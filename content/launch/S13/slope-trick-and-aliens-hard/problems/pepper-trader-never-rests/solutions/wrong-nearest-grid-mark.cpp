#include <bits/stdc++.h>
using namespace std;

typedef priority_queue<pair<long long, long long>, vector<pair<long long, long long>>, greater<pair<long long, long long>>> Heap;

// Put weight w at c, then hand the outermost weight w to the other heap.
long long lift(Heap& src, Heap& dst, long long c, long long w, long long off) {
    c -= off;
    src.push({c, w});
    long long paid = 0;
    while (w > 0) {
        auto [key, have] = src.top();
        src.pop();
        long long take = min(have, w);
        w -= take;
        paid += take * (c - key);
        dst.push({-key - 2 * off, take});
        if (have > take) src.push({key, have - take});
    }
    return paid;
}

// post[i] is the post of day i + 1, for i = 0..n-1. Return the least total cost.
long long porterCost(int n, int step, const vector<int>& post) {
    // left holds (-point - off, weight), right holds (point - off, weight)
    Heap left, right;
    left.push({0, 1000000000});
    right.push({0, 1000000000});
    long long off = 0, total = 0;  // total is 2 * step times the cost
    for (int day = 1; day <= n; day++) {
        off += step;
        long long a = post[day - 1], wide = 2 * step;
        long long lo = a - ((a - day % 2 * step) % wide + wide) % wide, hi = lo + wide;
        a = a - lo <= hi - a ? lo : hi;
        total += lift(left, right, -lo, hi - a, off) + lift(right, left, lo, hi - a, off);
        total += lift(left, right, -hi, a - lo, off) + lift(right, left, hi, a - lo, off);  // viz: day
    }
    return total / (2 * step);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, step;
    cin >> n >> step;
    vector<int> post(n);
    for (auto& x : post) cin >> x;
    cout << porterCost(n, step, post) << '\n';
    return 0;
}
