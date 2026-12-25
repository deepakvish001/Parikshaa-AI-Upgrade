#include <bits/stdc++.h>
using namespace std;

// traps holds {x, y}. Return the paths with at most one trap, modulo 1000000007.
long long safePaths(int w, int h, vector<pair<int, int>> traps) {
    const long long M = 1000000007;
    int size = w + h + 1;
    vector<long long> fact(size, 1), inv(size, 1);
    for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % M;
    long long base = fact[size - 1], e = M - 2, r = 1;
    while (e) {
        if (e & 1) r = r * base % M;
        base = base * base % M;
        e >>= 1;
    }
    inv[size - 1] = r;
    for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    auto ways = [&](int dx, int dy) { return fact[dx + dy] * inv[dx] % M * inv[dy] % M; };
    sort(traps.begin(), traps.end());
    traps.push_back({w, h});
    int m = traps.size();
    vector<long long> first(m), second(m);
    for (int i = 0; i < m; i++) {
        auto [x, y] = traps[i];
        long long once = 0, twice = 0;
        for (int j = 0; j < i; j++) {
            if (traps[j].second > y) continue;
            long long way = ways(x - traps[j].first, y - traps[j].second);
            once = (once + first[j] * way) % M;
            twice = (twice + second[j] * way) % M;
        }
        first[i] = (ways(x, y) - once + M) % M;  // viz: point
        second[i] = (once - twice + M) % M;
    }
    return (first[m - 1] + second[m - 1]) % M;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w, h, k;
    cin >> w >> h >> k;
    vector<pair<int, int>> traps(k);
    for (auto& [x, y] : traps) cin >> x >> y;
    cout << safePaths(w, h, traps) << '\n';
    return 0;
}
