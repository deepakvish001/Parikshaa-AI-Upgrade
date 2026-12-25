#include <bits/stdc++.h>
using namespace std;

// Returns {pair number (from 1), rounds}.
pair<int, int> slowestPair(const vector<pair<long long, long long>>& pairs) {
    int best = 0, most = -1;
    for (int i = 0; i < (int)pairs.size(); i++) {
        long long x = pairs[i].first, y = pairs[i].second;
        if (x < y) swap(x, y);
        int rounds = 0;
        while (y != 0) {
            long long rest = x % y;  // viz: round
            x = y;
            y = rest;
            rounds++;
        }
        if (rounds >= most) {
            most = rounds;
            best = i + 1;
        }
    }
    return {best, most};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<pair<long long, long long>> pairs(t);
    for (auto& p : pairs) cin >> p.first >> p.second;
    auto [best, most] = slowestPair(pairs);
    cout << best << ' ' << most << '\n';
    return 0;
}
