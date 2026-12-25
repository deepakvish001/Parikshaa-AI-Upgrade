#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long countWalks(int n, int m, vector<pair<int, int>> hills) {
    int top = n + m;
    vector<long long> fact(top + 1, 1), inverse(top + 1, 1);
    for (int i = 1; i <= top; i++) {
        fact[i] = fact[i - 1] * i % MOD;  // viz: fact
    }
    long long result = 1, base = fact[top];
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    inverse[top] = result;
    for (int i = top; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    auto good = [&](int ax, int ay, int bx, int by) {
        int east = bx - ax, north = by - ay, steps = east + north;
        long long ways = fact[steps] * inverse[east] % MOD * inverse[north] % MOD;
        int low = by - ax - 1;
        if (low >= 0) ways -= fact[steps] * inverse[low] % MOD * inverse[steps - low] % MOD;
        return (ways + MOD) % MOD;
    };
    sort(hills.begin(), hills.end());
    hills.push_back({n, m});
    vector<long long> first(hills.size());
    for (size_t i = 0; i < hills.size(); i++) {
        auto [x, y] = hills[i];
        long long value = good(0, 0, x, y);
        for (size_t j = 0; j < i; j++) {
            auto [px, py] = hills[j];
            if (py <= y && i + 1 == hills.size()) value = (value - good(0, 0, px, py) * good(px, py, x, y)) % MOD;
        }
        first[i] = (value + MOD) % MOD;  // viz: point
    }
    return first.back();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> hills(k);
    for (auto& h : hills) cin >> h.first >> h.second;
    cout << countWalks(n, m, hills) << '\n';
    return 0;
}
