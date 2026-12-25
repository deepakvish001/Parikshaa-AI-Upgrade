#include <bits/stdc++.h>
using namespace std;

const int MOD = 1000000007;

vector<int> exactGroups(int m, const vector<int>& a, const vector<pair<int, int>>& orders) {
    vector<int> code(1 << m, 0);
    int total = 1;
    for (int j = 0; j < m; j++) {
        for (int s = 0; s < (1 << j); s++) code[s | (1 << j)] = code[s] + total;
        total *= 3;
    }
    vector<int> cnt(total, 0);
    for (int x : a) cnt[code[x]]++;
    for (int step = 1; step < total; step *= 3)
        for (int start = 0; start < total; start += 3 * step)
            for (int i = start; i < start + step; i++) cnt[i + 2 * step] = cnt[i] + cnt[i + step];
    vector<int> power(a.size() + 1, 1);
    for (size_t i = 1; i < power.size(); i++) power[i] = power[i - 1] * 2 % MOD;
    vector<int> groups(total);
    for (int i = 0; i < total; i++) groups[i] = ((1LL << min(cnt[i], 62)) - 1) % MOD;
    for (int step = 1; step < total; step *= 3)
        for (int start = 0; start < total; start += 3 * step)
            for (int i = start; i < start + step; i++) {
                long long rest = (long long)groups[i + 2 * step] - groups[i] - groups[i + step];
                groups[i + 2 * step] = (rest % MOD + MOD) % MOD;
            }
    vector<int> out;
    for (auto [x, y] : orders) {
        int ways = (x & ~y) ? 0 : groups[code[x] + 2 * code[y ^ x]];  // viz: order
        out.push_back(ways);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, m;
    cin >> n >> q >> m;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<pair<int, int>> orders(q);
    for (auto& [x, y] : orders) cin >> x >> y;
    for (int x : exactGroups(m, a, orders)) cout << x << ' ';
    cout << '\n';
    return 0;
}
