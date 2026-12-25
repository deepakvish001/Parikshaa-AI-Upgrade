#include <algorithm>
#include <atomic>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <deque>
#include <functional>
#include <iostream>
#include <mutex>
#include <set>
#include <thread>
#include <vector>
using namespace std;

// Ends a stuck run by itself.
struct Watchdog {
    mutex m;
    condition_variable cv;
    bool done = false;
    thread t;
    Watchdog() {
        t = thread([this] {
            unique_lock<mutex> l(m);
            if (!cv.wait_for(l, chrono::milliseconds(1200), [this] { return done; })) {
                fputs("STUCK\n", stdout);
                fflush(stdout);
                std::_Exit(0);
            }
        });
    }
    ~Watchdog() {
        {
            lock_guard<mutex> l(m);
            done = true;
        }
        cv.notify_all();
        t.join();
    }
};

inline void nap() { this_thread::sleep_for(chrono::microseconds(100)); }

// A place where threads wait for each other once; it gives up after a short while.
struct Meet {
    mutex m;
    condition_variable cv;
    int here = 0;
    int want = 1;
    bool open = false;
    void arrive() {
        unique_lock<mutex> l(m);
        if (++here >= want) open = true;
        if (!open) cv.wait_for(l, chrono::milliseconds(150), [this] { return open; });
        open = true;
        cv.notify_all();
    }
};

Meet afterRead, afterUnlock;
thread_local bool worker = false;
thread_local bool readOnce = false;
thread_local bool unlockedOnce = false;

class Mutex {
    mutex m;

public:
    void lock() { m.lock(); }
    void unlock() {
        m.unlock();
        if (worker && !unlockedOnce) {
            unlockedOnce = true;
            afterUnlock.arrive();
        }
    }
};

class Store {
    atomic<int> value{0};

public:
    int read() {
        int v = value.load();
        if (worker && !readOnce) {
            readOnce = true;
            afterRead.arrive();
        }
        return v;
    }
    void write(int v) { value.store(v); }
};

class TokenCounter {
    Store& store;
    Mutex guard;

public:
    TokenCounter(Store& store) : store(store) {}
    void add(int plates) {
        int now;
        {
            lock_guard<Mutex> held(guard);
            now = store.read();
        }
        lock_guard<Mutex> again(guard);
        store.write(now + plates);
    }
    int total() {
        lock_guard<Mutex> held(guard);
        return store.read();
    }
};

int main() {
    int k;
    cin >> k;
    vector<vector<int>> jobs(k);
    for (auto& job : jobs) {
        int m;
        cin >> m;
        job.resize(m);
        for (int& x : job) cin >> x;
    }
    afterRead.want = k;
    afterUnlock.want = k;
    Store store;
    TokenCounter counter(store);
    Watchdog dog;
    vector<thread> threads;
    for (int i = 0; i < k; i++)
        threads.emplace_back([&, i] {
            worker = true;
            for (int x : jobs[i]) counter.add(x);
        });
    for (thread& t : threads) t.join();
    cout << counter.total() << endl;
    return 0;
}
