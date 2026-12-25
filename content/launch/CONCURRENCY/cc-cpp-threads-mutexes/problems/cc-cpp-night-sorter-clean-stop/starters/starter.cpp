#include <atomic>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <functional>
#include <iostream>
#include <mutex>
#include <queue>
#include <thread>
#include <vector>
using namespace std;

// Write the class Sorter here.
class Sorter {
public:
    Sorter(int k, function<void(int)> handle) {}
    bool post(int letter) { return false; }
    void shutdown() {}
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

// holds every letter at the desk until the room is being closed
struct Gate {
    mutex m;
    condition_variable cv;
    bool open = false;
    int inside = 0, peak = 0, handled = 0;
    long long sum = 0;
};

int main() {
    Watchdog watchdog;
    int t;
    cin >> t;
    while (t--) {
        int k, m;
        cin >> k >> m;
        vector<int> letters(m);
        for (int& x : letters) cin >> x;
        Gate g;
        Sorter sorter(k, [&g](int x) {
            unique_lock<mutex> l(g.m);
            g.inside++;
            if (g.inside > g.peak) g.peak = g.inside;
            g.cv.notify_all();
            g.cv.wait(l, [&g] { return g.open; });
            g.inside--;
            g.handled++;
            g.sum += x;
        });
        for (int x : letters) sorter.post(x);
        {
            unique_lock<mutex> l(g.m);
            int busy = m < k ? m : k;
            g.cv.wait_for(l, chrono::milliseconds(60), [&] { return g.inside >= busy; });
        }
        // let the free sorters fall asleep
        this_thread::sleep_for(chrono::milliseconds(10));
        thread opener([&g] {
            this_thread::sleep_for(chrono::milliseconds(15));
            {
                lock_guard<mutex> l(g.m);
                g.open = true;
            }
            g.cv.notify_all();
        });
        sorter.shutdown();
        int handled, peak;
        long long sum;
        {
            lock_guard<mutex> l(g.m);
            handled = g.handled;
            sum = g.sum;
            peak = g.peak;
        }
        opener.join();
        bool late = sorter.post(7);
        sorter.shutdown();
        cout << handled << ' ' << sum << ' ' << peak << ' ' << (late ? 1 : 0) << '\n';
    }
    return 0;
}
