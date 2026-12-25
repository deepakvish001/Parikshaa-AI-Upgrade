#include <atomic>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <future>
#include <iostream>
#include <mutex>
#include <stdexcept>
#include <string>
#include <thread>
#include <vector>
#include <algorithm>
using namespace std;

thread_local int myRank = 0;
thread_local bool sawStock = false;
thread_local bool triedSwap = false;

struct Counter {
    std::atomic<long long> v{0};
    std::mutex m;
    std::condition_variable cv;
    int crowd = 0, arrived = 0;
    bool open = false;
    std::vector<char> swapped, stored;
    void arm(int n) {
        crowd = n;
        arrived = 0;
        open = false;
        swapped.assign(n, 0);
        stored.assign(n, 0);
    }
    void waitTurn(std::vector<char>& done, int rank) {
        std::unique_lock<std::mutex> lk(m);
        cv.wait_for(lk, std::chrono::milliseconds(60), [&] {
            for (int i = 0; i < rank; i++)
                if (!done[i]) return false;
            return true;
        });
    }
    void mark(std::vector<char>& done, int rank) {
        {
            std::lock_guard<std::mutex> lk(m);
            done[rank] = 1;
        }
        cv.notify_all();
    }
    void leave() {
        mark(swapped, myRank);
        mark(stored, crowd - 1 - myRank);
    }
    long long load(std::memory_order = std::memory_order_seq_cst) {
        long long seen = v.load();
        if (crowd > 0 && !sawStock) {
            sawStock = true;
            std::unique_lock<std::mutex> lk(m);
            if (++arrived >= crowd) open = true;
            cv.notify_all();
            if (!cv.wait_for(lk, std::chrono::milliseconds(60), [&] { return open; })) {
                open = true;
                cv.notify_all();
            }
        }
        return seen;
    }
    void store(long long x, std::memory_order = std::memory_order_seq_cst) {
        if (crowd > 0) waitTurn(stored, crowd - 1 - myRank);
        v.store(x);
        if (crowd > 0) mark(stored, crowd - 1 - myRank);
    }
    bool compare_exchange_strong(long long& expected, long long desired) {
        bool first = crowd > 0 && !triedSwap;
        triedSwap = true;
        if (first) waitTurn(swapped, myRank);
        bool ok = v.compare_exchange_strong(expected, desired);
        if (first) mark(swapped, myRank);
        return ok;
    }
    bool compare_exchange_weak(long long& expected, long long desired) { return compare_exchange_strong(expected, desired); }
    long long fetch_add(long long d, std::memory_order = std::memory_order_seq_cst) { return v.fetch_add(d); }
    long long fetch_sub(long long d, std::memory_order = std::memory_order_seq_cst) { return v.fetch_sub(d); }
    long long operator++() { return v.fetch_add(1) + 1; }
    long long operator++(int) { return v.fetch_add(1); }
    long long operator--() { return v.fetch_sub(1) - 1; }
    long long operator--(int) { return v.fetch_sub(1); }
    long long operator+=(long long d) { return v.fetch_add(d) + d; }
    long long operator-=(long long d) { return v.fetch_sub(d) - d; }
    long long value() const { return v.load(); }
};

bool takeIfEnough(Counter& stock, long long want) {
    long long have = stock.load();
    while (have >= want) {
        if (stock.compare_exchange_weak(have, have - want)) return true;
    }
    return false;
}

void raiseTo(Counter& best, long long value) {
    long long old = best.load();
    while (old < value && !best.compare_exchange_weak(old, value)) {
    }
}

struct Watchdog {
    std::mutex m;
    std::condition_variable cv;
    bool done = false;
    std::thread t;
    Watchdog() : t([this] {
        std::unique_lock<std::mutex> lk(m);
        if (!cv.wait_for(lk, std::chrono::milliseconds(1700), [this] { return done; })) {
            std::fputs("STUCK\n", stdout);
            std::fflush(stdout);
            std::_Exit(0);
        }
    }) {}
    ~Watchdog() {
        {
            std::lock_guard<std::mutex> lk(m);
            done = true;
        }
        cv.notify_all();
        t.join();
    }
};

int main() {
    Watchdog guard;
    long long s;
    int t;
    cin >> s >> t;
    Counter stock, best;
    stock.v = s;
    while (t--) {
        int kind;
        cin >> kind;
        if (kind == 3) {
            long long x;
            cin >> x;
            stock.v += x;
            cout << stock.value() << '\n';
            continue;
        }
        int k;
        cin >> k;
        vector<long long> vals(k, 0);
        if (kind == 1) {
            long long w;
            cin >> w;
            for (auto& x : vals) x = w;
        } else {
            for (auto& x : vals) cin >> x;
        }
        Counter& target = kind == 1 ? stock : best;
        target.arm(k);
        vector<int> order(k), rank(k);
        for (int i = 0; i < k; i++) order[i] = i;
        stable_sort(order.begin(), order.end(), [&](int a, int b) { return vals[a] < vals[b]; });
        for (int i = 0; i < k; i++) rank[order[i]] = i;
        atomic<int> served{0};
        vector<thread> people;
        for (int i = 0; i < k; i++)
            people.emplace_back([&, i] {
                myRank = rank[i];
                if (kind == 1) {
                    if (takeIfEnough(stock, vals[i])) served++;
                } else {
                    raiseTo(best, vals[i]);
                }
                target.leave();
            });
        for (auto& p : people) p.join();
        target.arm(0);
        if (kind == 1)
            cout << served.load() << ' ' << stock.value() << '\n';
        else
            cout << best.value() << '\n';
    }
    return 0;
}
