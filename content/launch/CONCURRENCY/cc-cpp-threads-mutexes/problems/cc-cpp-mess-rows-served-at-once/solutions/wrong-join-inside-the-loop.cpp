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

void serveAll(int k, const function<void(int)>& serve) {
    vector<thread> servers;
    for (int i = 0; i < k; i++) {
        servers.emplace_back([&serve, i] { serve(i); });
        servers.back().join();
    }
}

mutex gateLock;
condition_variable gate;
int arrived = 0;
bool gaveUp = false;
set<thread::id> workers;

int main() {
    int k;
    cin >> k;
    vector<vector<int>> rows(k);
    for (auto& row : rows) {
        int m;
        cin >> m;
        row.resize(m);
        for (int& x : row) cin >> x;
    }
    vector<atomic<int>> total(k);
    for (auto& t : total) t = 0;
    atomic<int> finished(0);
    thread::id self = this_thread::get_id();
    Watchdog dog;
    function<void(int)> serve = [&](int i) {
        {
            unique_lock<mutex> l(gateLock);
            if (this_thread::get_id() != self) workers.insert(this_thread::get_id());
            arrived++;
            gate.notify_all();
            if (!gaveUp && !gate.wait_for(l, chrono::milliseconds(200), [&] { return arrived >= k || gaveUp; })) gaveUp = true;
            gate.notify_all();
        }
        this_thread::sleep_for(chrono::milliseconds(30));
        int sum = 0;
        for (int x : rows[i]) sum += x;
        total[i] = sum;
        finished++;
    };
    serveAll(k, serve);
    int done = finished.load();
    {
        lock_guard<mutex> l(gateLock);
        for (int i = 0; i < k; i++) cout << total[i].load() << (i + 1 < k ? " " : "\n");
        cout << "threads " << workers.size() << " finished " << done << " together " << (gaveUp ? "no" : "yes") << endl;
    }
    if (done < k) {
        fflush(stdout);
        std::_Exit(0);
    }
    return 0;
}
