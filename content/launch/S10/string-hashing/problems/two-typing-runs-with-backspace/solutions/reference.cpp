#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 MODP = (1ULL << 61) - 1;
u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MODP) + (u64)(r >> 61);
    return x >= MODP ? x - MODP : x;
}

// queries[i] = {l1, r1, l2, r2}. Return one common length for each query.
vector<int> commonStarts(const string& keys, const vector<array<int, 4>>& queries) {
    int n = keys.size();
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    u64 base = rng() % (MODP - 1000) + 500;
    vector<u64> pw(n + 1, 1), screen{0}, value(n + 1, 0);
    vector<int> height(n + 1, 0);
    vector<vector<int>> times(1, vector<int>{0});
    for (int t = 1; t <= n; t++) {
        pw[t] = mulmod(pw[t - 1], base);
        char key = keys[t - 1];
        if (key != '-') screen.push_back((mulmod(screen.back(), base) + key) % MODP);
        else if (screen.size() > 1) screen.pop_back();
        int d = screen.size() - 1;
        height[t] = d;
        value[t] = screen.back();
        if (d == (int)times.size()) times.push_back({});
        times[d].push_back(t);
    }
    vector<vector<int>> low{height};
    for (int step = 1; 2 * step <= n + 1; step *= 2) {
        vector<int> next_(low.back().size() - step);
        for (size_t i = 0; i < next_.size(); i++) next_[i] = min(low.back()[i], low.back()[i + step]);
        low.push_back(next_);
    }
    auto floorOf = [&](int l, int r) {
        int k = __lg(r - l + 2);
        return min(low[k][l - 1], low[k][r - (1 << k) + 1]);
    };
    auto state = [&](int d, int r) {
        return value[*(upper_bound(times[d].begin(), times[d].end(), r) - 1)];
    };
    vector<int> res;
    for (auto [l1, r1, l2, r2] : queries) {
        int m1 = floorOf(l1, r1), m2 = floorOf(l2, r2);  // viz: cut
        u64 base1 = state(m1, r1), base2 = state(m2, r2);
        int lo = 0, hi = min(height[r1] - m1, height[r2] - m2);
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            u64 a = (state(m1 + mid, r1) + MODP - mulmod(base1, pw[mid])) % MODP;
            u64 b = (state(m2 + mid, r2) + MODP - mulmod(base2, pw[mid])) % MODP;
            if (a == b) lo = mid;
            else hi = mid - 1;
        }
        res.push_back(lo);  // viz: found
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string keys;
    cin >> n >> q >> keys;
    vector<array<int, 4>> queries(q);
    for (auto& e : queries) cin >> e[0] >> e[1] >> e[2] >> e[3];
    for (int v : commonStarts(keys, queries)) cout << v << '\n';
    return 0;
}
