#include <bits/stdc++.h>
using namespace std;

struct Bends {
    typedef pair<long long, long long> Bend;
    // a heap keeps (signed point - its shift, weight); the sign makes the inner bend the smallest
    priority_queue<Bend, vector<Bend>, greater<Bend>> heap[2];
    long long shift[2] = {0, 0};

    // Put weight w at c, then hand the innermost weight w to the other heap (at a tie, the new one).
    long long lift(int side, long long c, long long w) {
        long long both = shift[0] + shift[1], paid = 0, got = 0;
        c -= shift[side];
        while (got < w && !heap[side].empty() && heap[side].top().first < c) {
            auto [key, have] = heap[side].top();
            heap[side].pop();
            long long take = min(have, w - got);
            got += take;
            paid += take * (c - key);
            heap[1 - side].push({-key - both, take});
            if (have > take) heap[side].push({key, have - take});
        }
        if (got > 0) heap[side].push({c, got});
        if (got < w) heap[1 - side].push({-c - both, w - got});
        return paid;
    }
};

// low[i] and high[i] belong to hives i + 1 and i + 2. Return the least cost or -1.
long long frameMoves(int n, const vector<int>& now, const vector<int>& low, const vector<int>& high) {
    Bends bends;
    long long total = 0, first = 0, last = 1000000000000000000LL;  // possible frames in this hive: first..last
    int up = 0;  // the heap that now holds the bends of the rising part
    for (int i = 0; i < n; i++) {
        if (i > 0) {
            long long from = max(0LL, low[i - 1] - last);
            last = high[i - 1] - first;
            first = from;
            if (first > last) return -1;
            up = 1 - up;
            bends.shift[up] += high[i - 1];
            bends.shift[1 - up] -= low[i - 1];
        }
        if (i == 0 || bends.heap[up].empty() || bends.heap[up].top().first + bends.shift[up] < 0) total += bends.lift(up, 0, 4LL * n);
        total += bends.lift(up, now[i], 1);
        total += bends.lift(1 - up, -now[i], 1);  // viz: hive
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> now(n), low(n - 1), high(n - 1);
    for (auto& x : now) cin >> x;
    for (auto& x : low) cin >> x;
    for (auto& x : high) cin >> x;
    cout << frameMoves(n, now, low, high) << '\n';
    return 0;
}
