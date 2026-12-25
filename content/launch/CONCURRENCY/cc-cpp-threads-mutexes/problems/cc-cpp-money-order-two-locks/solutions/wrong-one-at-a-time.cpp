#include <atomic>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>
using namespace std;

thread_local int held = 0;
thread_local int wanted = 2;
thread_local bool hasMet = false;
atomic<int> unsafe{0};

struct Meeting {
    mutex m;
    condition_variable cv;
    bool on = false;
    int arrived = 0;
    // makes both clerks hold their first lock at the same moment
    void meet() {
        if (hasMet) return;
        hasMet = true;
        unique_lock<mutex> l(m);
        if (!on) return;
        arrived++;
        cv.notify_all();
        cv.wait_for(l, chrono::milliseconds(100), [this] { return arrived >= 2; });
    }
} meeting;

class OfficeLock {
    mutex m;
    condition_variable cv;
    bool taken = false;
    thread::id owner;

    void take() {
        taken = true;
        owner = this_thread::get_id();
        held++;
    }

    // asking again for a lock you hold can never succeed
    void again() {
        if (mine()) {
            fputs("STUCK\n", stdout);
            fflush(stdout);
            _Exit(0);
        }
    }

public:
    void lock() {
        again();
        {
            unique_lock<mutex> l(m);
            cv.wait(l, [this] { return !taken; });
            take();
        }
        if (held == 1) meeting.meet();
    }
    bool try_lock() {
        again();
        lock_guard<mutex> l(m);
        if (taken) return false;
        take();
        return true;
    }
    void unlock() {
        {
            lock_guard<mutex> l(m);
            taken = false;
            held--;
        }
        cv.notify_one();
    }
    bool mine() {
        lock_guard<mutex> l(m);
        return taken && owner == this_thread::get_id();
    }
};

struct Office {
    OfficeLock lock;
    atomic<long long> cash{0};
    void add(long long x) {
        if (!lock.mine() || held != wanted) unsafe++;
        cash += x;
    }
};

void sendMoney(Office& from, Office& to, long long amount) {
    if (&from == &to) return;
    {
        lock_guard<OfficeLock> one(from.lock);
        from.add(-amount);
    }
    lock_guard<OfficeLock> two(to.lock);
    to.add(amount);
}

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

int main() {
    Watchdog watchdog;
    int n, q;
    cin >> n >> q;
    vector<Office> offices(n);
    for (Office& o : offices) {
        long long x;
        cin >> x;
        o.cash = x;
    }
    int meetings = 0;
    while (q--) {
        int a, b;
        long long x, y;
        cin >> a >> b >> x >> y;
        Office& first = offices[a - 1];
        Office& second = offices[b - 1];
        meeting.on = a != b && meetings < 3;
        if (meeting.on) meetings++;
        meeting.arrived = 0;
        unsafe = 0;
        thread one([&] {
            wanted = a == b ? 1 : 2;
            sendMoney(first, second, x);
        });
        thread two([&] {
            wanted = a == b ? 1 : 2;
            sendMoney(second, first, y);
        });
        one.join();
        two.join();
        if (unsafe > 0)
            cout << "UNSAFE\n";
        else
            cout << first.cash << ' ' << second.cash << '\n';
    }
    long long total = 0;
    for (Office& o : offices) total += o.cash;
    cout << total << '\n';
    return 0;
}
