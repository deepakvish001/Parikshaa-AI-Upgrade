#include <atomic>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <functional>
#include <iostream>
#include <mutex>
#include <queue>
#include <string>
#include <thread>
#include <vector>
using namespace std;
class ParcelBelt {
    const size_t cap;
    queue<int> q;
    bool closed = false;
    mutex m;
    condition_variable room, goods;

public:
    ParcelBelt(int cap) : cap(cap) {}
    bool push(int x) {
        unique_lock<mutex> l(m);
        room.wait(l, [this] { return closed || q.size() < cap; });
        if (closed) return false;
        q.push(x);
        goods.notify_one();
        return true;
    }
    bool pop(int& x) {
        unique_lock<mutex> l(m);
        goods.wait(l, [this] { return closed || !q.empty(); });
        if (q.empty()) return false;
        x = q.front();
        q.pop();
        room.notify_one();
        return true;
    }
    void close() {
        lock_guard<mutex> l(m);
        closed = true;
        room.notify_all();
        goods.notify_all();
    }
};

struct Watchdog {
    mutex m;
    condition_variable cv;
    bool done = false;
    thread t;
    Watchdog() : t([this] {
        unique_lock<mutex> l(m);
        if (!cv.wait_for(l, chrono::milliseconds(1200), [this] { return done; })) {
            fputs("STUCK\n", stdout);
            fflush(stdout);
            _Exit(0);
        }
    }) {}
    ~Watchdog() {
        {
            lock_guard<mutex> l(m);
            done = true;
        }
        cv.notify_all();
        t.join();
    }
};

void nap() { this_thread::sleep_for(chrono::milliseconds(12)); }

int main() {
    Watchdog watchdog;
    int t;
    cin >> t;
    while (t--) {
        int cap, p, c, n;
        cin >> cap >> p >> c >> n;
        vector<int> a(n);
        for (int& x : a) cin >> x;

        // a normal day
        int taken = 0;
        long long sum = 0;
        bool ordered = true;
        {
            ParcelBelt belt(cap);
            mutex tally;
            vector<thread> loaders, porters;
            for (int i = 0; i < c; i++)
                porters.emplace_back([&] {
                    int x, at = 0;
                    while (belt.pop(x)) {
                        lock_guard<mutex> l(tally);
                        taken++;
                        sum += x;
                        // with one loader and one porter the order is fixed
                        if (p == 1 && c == 1 && (at >= n || a[at] != x)) ordered = false;
                        at++;
                    }
                });
            for (int i = 0; i < p; i++)
                loaders.emplace_back([&, i] {
                    for (int j = i; j < n; j += p) belt.push(a[j]);
                });
            for (thread& th : loaders) th.join();
            belt.close();
            for (thread& th : porters) th.join();
        }

        // a full belt is closed while loaders wait
        atomic<int> accepted{0};
        int drained = 0;
        {
            ParcelBelt belt(cap);
            vector<thread> loaders;
            for (int i = 0; i < p; i++)
                loaders.emplace_back([&, i] {
                    for (int j = i; j < n; j += p)
                        if (belt.push(a[j])) accepted++;
                });
            nap();
            belt.close();
            for (thread& th : loaders) th.join();
            int x;
            while (drained <= n && belt.pop(x)) drained++;
        }

        // porters wait at an empty belt
        atomic<int> told{0};
        {
            ParcelBelt belt(cap);
            vector<thread> porters;
            for (int i = 0; i < c; i++)
                porters.emplace_back([&] {
                    int x;
                    if (!belt.pop(x)) told++;
                });
            nap();
            belt.close();
            for (thread& th : porters) th.join();
        }
        cout << taken << ' ' << sum << ' ' << (ordered ? "ok" : "disorder") << ' ' << accepted << ' ' << drained << ' ' << told << '\n';
    }
    return 0;
}
