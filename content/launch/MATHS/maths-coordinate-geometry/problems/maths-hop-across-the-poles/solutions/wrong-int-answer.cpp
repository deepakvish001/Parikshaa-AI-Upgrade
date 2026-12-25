#include <bits/stdc++.h>
using namespace std;

// poles holds {a, b}. Return the final {x, y}.
pair<long long, long long> finalSpot(long long x, long long y, long long k, const vector<pair<int, int>>& poles) {
    long long u = x, v = y;
    for (auto [a, b] : poles) {
        u = 2 * a - u;
        v = 2 * b - v;  // viz: hop
    }
    if (poles.size() % 2 == 0) return {(int)x + (int)k * (int)(u - x), (int)y + (int)k * (int)(v - y)};
    if (k % 2 == 1) return {u, v};
    return {x, y};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k, x, y;
    cin >> n >> k >> x >> y;
    vector<pair<int, int>> poles(n);
    for (auto& p : poles) cin >> p.first >> p.second;
    auto spot = finalSpot(x, y, k, poles);
    cout << spot.first << ' ' << spot.second << '\n';
    return 0;
}
