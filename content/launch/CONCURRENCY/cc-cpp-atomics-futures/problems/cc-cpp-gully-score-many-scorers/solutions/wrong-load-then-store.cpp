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

struct Counter {
    std::atomic<long long> v{0};
    std::mutex m;
    std::condition_variable cv;
    int group = 1, arrived = 0;
    long long gen = 0;
    bool off = false;
    long long load(std::memory_order = std::memory_order_seq_cst) {
        long long seen = v.load();
        std::unique_lock<std::mutex> lk(m);
        if (off) return seen;
        long long g = gen;
        if (++arrived >= group) {
            arrived = 0;
            ++gen;
            cv.notify_all();
        } else if (!cv.wait_for(lk, std::chrono::milliseconds(150), [&] { return gen != g || off; })) {
            off = true;
            cv.notify_all();
        }
        return seen;
    }
    void store(long long x, std::memory_order = std::memory_order_seq_cst) { v.store(x); }
    bool compare_exchange_weak(long long& e, long long d) { return v.compare_exchange_strong(e, d); }
    bool compare_exchange_strong(long long& e, long long d) { return v.compare_exchange_strong(e, d); }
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

struct Board {
    Counter runs, wickets, balls, dots, boundaries;
};

void recordBall(Board& board, int result) {
    board.balls.store(board.balls.load() + 1);
    if (result < 0) {
        board.wickets.fetch_add(1);
        return;
    }
    board.runs.store(board.runs.load() + result);
    if (result == 0) board.dots.fetch_add(1);
    if (result == 4 || result == 6) board.boundaries.fetch_add(1);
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
    int k, q;
    cin >> k >> q;
    vector<vector<int>> mine(k);
    for (int i = 0; i < q; i++) {
        int s, r;
        cin >> s >> r;
        mine[s - 1].push_back(r);
    }
    Board board;
    int busy = 0;
    for (auto& list : mine) busy += !list.empty();
    for (Counter* c : {&board.runs, &board.wickets, &board.balls, &board.dots, &board.boundaries}) c->group = max(busy, 1);
    vector<thread> scorers;
    for (int i = 0; i < k; i++)
        scorers.emplace_back([&, i] {
            for (int r : mine[i]) recordBall(board, r);
        });
    for (auto& t : scorers) t.join();
    cout << board.runs.value() << ' ' << board.wickets.value() << ' ' << board.balls.value() << ' '
         << board.dots.value() << ' ' << board.boundaries.value() << '\n';
    return 0;
}
