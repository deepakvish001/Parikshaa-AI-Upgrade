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

// CondVar works like std::condition_variable. The test program can also see who sleeps on it.
class CondVar;
mutex bellListLock;
vector<CondVar*> bells;

class CondVar {
    struct Sleeper { bool go = false; };
    mutex m;
    condition_variable c;
    deque<Sleeper*> q;

public:
    CondVar() {
        lock_guard<mutex> g(bellListLock);
        bells.push_back(this);
    }
    ~CondVar() {
        lock_guard<mutex> g(bellListLock);
        bells.erase(remove(bells.begin(), bells.end(), this), bells.end());
    }
    void wait(unique_lock<mutex>& lk) {
        Sleeper s;
        {
            lock_guard<mutex> g(m);
            q.push_back(&s);
        }
        lk.unlock();
        {
            unique_lock<mutex> g(m);
            c.wait(g, [&] { return s.go; });
        }
        lk.lock();
    }
    template <class Pred>
    void wait(unique_lock<mutex>& lk, Pred ready) {
        while (!ready()) wait(lk);
    }
    void notify_one() {
        lock_guard<mutex> g(m);
        if (q.empty()) return;
        q.front()->go = true;
        q.pop_front();
        c.notify_all();
    }
    void notify_all() {
        lock_guard<mutex> g(m);
        for (Sleeper* s : q) s->go = true;
        q.clear();
        c.notify_all();
    }
    int sleepers() {
        lock_guard<mutex> g(m);
        return (int)q.size();
    }
};

int sleepingNow() {
    lock_guard<mutex> g(bellListLock);
    int total = 0;
    for (CondVar* b : bells) total += b->sleepers();
    return total;
}

// Waits until every started thread is asleep or has finished.
void settle(int started, atomic<int>& finished) {
    auto end = chrono::steady_clock::now() + chrono::milliseconds(100);
    while (sleepingNow() + finished.load() < started && chrono::steady_clock::now() < end) nap();
}

// Wakes the sleepers one at a time although nothing has changed (a false wake-up).
void falseWakes(int started, atomic<int>& finished) {
    int many = sleepingNow();
    for (int i = 0; i < many; i++) {
        {
            lock_guard<mutex> g(bellListLock);
            for (CondVar* b : bells) b->notify_one();
        }
        settle(started, finished);
    }
}

class OrderQueue {
    mutex m;
    CondVar arrived;
    deque<int> slips;

public:
    void push(int slip) {
        lock_guard<mutex> held(m);
        slips.push_back(slip);
        arrived.notify_one();
    }
    int pop() {
        unique_lock<mutex> held(m);
        if (slips.empty()) arrived.wait(held);
        if (slips.empty()) return 0;
        int slip = slips.front();
        slips.pop_front();
        return slip;
    }
    bool tryPop(int& slip) {
        lock_guard<mutex> held(m);
        if (slips.empty()) return false;
        slip = slips.front();
        slips.pop_front();
        return true;
    }
};

int main() {
    int q;
    cin >> q;
    Watchdog dog;
    OrderQueue orders;
    int held = 0;
    while (q--) {
        int kind, x = 0;
        cin >> kind;
        if (kind == 1) {
            cin >> x;
            orders.push(x);
            held++;
        } else if (kind == 2) {
            cout << orders.pop() << endl;
            held--;
        } else if (orders.tryPop(x)) {
            cout << x << endl;
            held--;
        } else {
            cout << "empty" << endl;
        }
    }
    cout << "left";
    for (int x; held > 0 && orders.tryPop(x); held--) cout << ' ' << x;
    cout << endl;

    int c, p;
    cin >> c >> p;
    vector<int> fresh(p);
    for (int& x : fresh) cin >> x;
    OrderQueue kitchen;
    vector<vector<int>> got(c);
    atomic<int> finished(0);
    vector<thread> cooks;
    int started = 0;
    for (int i = 0; i < c; i++) {
        int share = p / c + (i < p % c ? 1 : 0);
        if (share == 0) continue;
        cooks.emplace_back([&, i, share] {
            for (int j = 0; j < share; j++) got[i].push_back(kitchen.pop());
            finished++;
        });
        settle(++started, finished);
    }
    falseWakes(started, finished);
    for (int x : fresh) kitchen.push(x);
    for (thread& t : cooks) t.join();

    vector<int> all;
    bool inOrder = true;
    for (auto& mine : got) {
        size_t at = 0;
        for (int x : mine) {
            all.push_back(x);
            while (at < fresh.size() && fresh[at] != x) at++;
            if (at == fresh.size()) inOrder = false;
            else at++;
        }
    }
    sort(all.begin(), all.end());
    cout << "cooked";
    for (int x : all) cout << ' ' << x;
    cout << endl << "order " << (inOrder ? "ok" : "broken") << endl;
    return 0;
}
