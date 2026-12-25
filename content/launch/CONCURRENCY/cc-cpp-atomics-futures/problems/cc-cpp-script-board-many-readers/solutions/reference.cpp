#include <malloc.h>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <iostream>
#include <mutex>
#include <shared_mutex>
#include <string>
#include <thread>
#include <vector>
using namespace std;

class CallBoard {
    vector<long long> cells;
    mutable shared_mutex gate;

public:
    explicit CallBoard(vector<long long> start) : cells(move(start)) {}
    template <class F> void look(F f) const {
        shared_lock<shared_mutex> lock(gate);
        f(cells);
    }
    template <class F> void change(F f) {
        unique_lock<shared_mutex> lock(gate);
        f(cells);
    }
};

// A place where the program's threads meet; it gives up after a short wait.
struct Meet {
    mutex m;
    condition_variable cv;
    bool gaveUp = false;
    template <class P> void until(unique_lock<mutex>& lock, int ms, P done) {
        cv.notify_all();
        if (!gaveUp && !cv.wait_for(lock, chrono::milliseconds(ms), done)) gaveUp = true;
    }
};

Meet readers, writers, halfway;
mutex watchLock;
condition_variable watchCv;
bool finished = false;

void together(const CallBoard& board, const vector<int>& spots) {
    int k = spots.size(), inside = 0, arrived = 0, peak = 0;
    vector<long long> seen(k, 0);
    vector<thread> crew;
    for (int j = 0; j < k; j++) {
        crew.emplace_back([&, j] {
            board.look([&](const vector<long long>& cells) {
                unique_lock<mutex> lock(readers.m);
                inside++;
                arrived++;
                if (inside > peak) peak = inside;
                readers.until(lock, 300, [&] { return arrived >= k; });
                seen[j] = cells[spots[j]];
                inside--;
            });
        });
    }
    for (auto& t : crew) t.join();
    cout << "look";
    for (long long x : seen) cout << ' ' << x;
    cout << " together " << peak << '\n';
}

void addAll(CallBoard& board, int k, int at, long long v) {
    int arrived = 0;
    vector<thread> crew;
    for (int j = 0; j < k; j++) {
        crew.emplace_back([&] {
            board.change([&](vector<long long>& cells) {
                unique_lock<mutex> lock(writers.m);
                long long old = cells[at];
                arrived++;
                writers.until(lock, 150, [&] { return arrived >= k; });
                cells[at] = old + v;
            });
        });
    }
    for (auto& t : crew) t.join();
    board.look([&](const vector<long long>& cells) { cout << "add " << cells[at] << '\n'; });
}

void transfer(CallBoard& board, int a, int b, long long v) {
    bool half = false, asked = false, done = false;
    long long total = 0;
    thread reader([&] {
        {
            unique_lock<mutex> lock(halfway.m);
            halfway.cv.wait(lock, [&] { return half; });
            asked = true;
        }
        halfway.cv.notify_all();
        board.look([&](const vector<long long>& cells) {
            lock_guard<mutex> lock(halfway.m);
            for (long long x : cells) total += x;
        });
        {
            lock_guard<mutex> lock(halfway.m);
            done = true;
        }
        halfway.cv.notify_all();
    });
    thread writer([&] {
        board.change([&](vector<long long>& cells) {
            unique_lock<mutex> lock(halfway.m);
            cells[a] -= v;
            half = true;
            halfway.cv.notify_all();
            halfway.cv.wait(lock, [&] { return asked; });
            halfway.until(lock, 60, [&] { return done; });
            cells[b] += v;
        });
    });
    writer.join();
    reader.join();
    board.look([&](const vector<long long>& cells) { cout << "saw " << total << " now " << cells[a] << ' ' << cells[b] << '\n'; });
}

int main() {
    mallopt(M_ARENA_MAX, 1);  // keep memory small with many threads
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> start(n);
    for (auto& x : start) cin >> x;
    thread watch([] {
        unique_lock<mutex> lock(watchLock);
        if (!watchCv.wait_for(lock, chrono::milliseconds(1400), [] { return finished; })) {
            fputs("STUCK\n", stdout);
            fflush(stdout);
            _Exit(0);
        }
    });
    CallBoard board(start);
    while (q--) {
        string kind;
        cin >> kind;
        if (kind == "L") {
            int k;
            cin >> k;
            vector<int> spots(k);
            for (int& s : spots) {
                cin >> s;
                s--;
            }
            together(board, spots);
        } else if (kind == "A") {
            int k, i;
            long long v;
            cin >> k >> i >> v;
            addAll(board, k, i - 1, v);
        } else {
            int a, b;
            long long v;
            cin >> a >> b >> v;
            transfer(board, a - 1, b - 1, v);
        }
        cout.flush();
    }
    {
        lock_guard<mutex> lock(watchLock);
        finished = true;
    }
    watchCv.notify_all();
    watch.join();
    return 0;
}
