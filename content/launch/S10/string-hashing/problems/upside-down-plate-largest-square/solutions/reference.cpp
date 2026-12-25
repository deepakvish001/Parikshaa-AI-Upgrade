#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 MODP = (1ULL << 61) - 1;
u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MODP) + (u64)(r >> 61);
    return x >= MODP ? x - MODP : x;
}

// Return {k, row, column} of the first hidden block of the largest side.
array<int, 3> upsideSquare(const vector<string>& page) {
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    u64 across = rng() % (MODP - 1000) + 500, down = rng() % (MODP - 1000) + 500;
    int r = page.size(), c = page[0].size(), side = min(r, c);
    vector<u64> pa(side + 1, 1), pd(side + 1, 1);
    for (int i = 0; i < side; i++) pa[i + 1] = mulmod(pa[i], across), pd[i + 1] = mulmod(pd[i], down);
    auto table = [&](bool turn) {
        vector<vector<u64>> t(r + 1, vector<u64>(c + 1, 0));
        for (int i = 0; i < r; i++) {
            u64 run = 0;
            for (int j = 0; j < c; j++) {
                char ch = turn ? page[r - 1 - i][c - 1 - j] : page[i][j];
                run = (mulmod(run, across) + ch) % MODP;
                t[i + 1][j + 1] = (mulmod(t[i][j + 1], down) + run) % MODP;
            }
        }
        return t;
    };
    auto here = table(false), turned = table(true);
    auto block = [&](const vector<vector<u64>>& t, int i, int j, int k) {
        u64 plus = (t[i + k][j + k] + mulmod(t[i][j], mulmod(pa[k], pd[k]))) % MODP;
        u64 minus = (mulmod(t[i + k][j], pa[k]) + mulmod(t[i][j + k], pd[k])) % MODP;
        return (plus + MODP - minus) % MODP;
    };
    auto first = [&](int k) {
        unordered_set<u64> seen;
        for (int i = 0; i + k <= r; i++)
            for (int j = 0; j + k <= c; j++) seen.insert(block(turned, i, j, k));
        for (int i = 0; i + k <= r; i++)
            for (int j = 0; j + k <= c; j++)
                if (seen.count(block(here, i, j, k))) return make_pair(i + 1, j + 1);
        return make_pair(0, 0);
    };
    int lo = 1, hi = side;
    pair<int, int> best = first(1);  // viz: start
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        pair<int, int> spot = first(mid);  // viz: try
        if (spot.first) {
            lo = mid, best = spot;  // viz: keep
        } else {
            hi = mid - 1;  // viz: drop
        }
    }
    return {lo, best.first, best.second};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> page(r);
    for (auto& row : page) cin >> row;
    auto [k, row, col] = upsideSquare(page);
    cout << k << ' ' << row << ' ' << col << '\n';
    return 0;
}
