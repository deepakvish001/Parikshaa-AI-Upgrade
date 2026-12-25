#include <bits/stdc++.h>
using namespace std;

vector<long long> sentBack(const vector<int>& c, const vector<pair<int, int>>& groups, const vector<pair<int, long long>>& questions) {
    int k = c.size(), full = 1 << k;
    vector<long long> shortage(full, 0);
    for (auto [mask, amount] : groups) shortage[mask] += amount;
    for (int j = 0; j < k; j++)
        for (int s = 0; s < full; s++)
            if (s >> j & 1) shortage[s] += shortage[s ^ (1 << j)];
    vector<long long> room(full, 0);
    for (int s = 1; s < full; s++) room[s] = room[s & (s - 1)] + c[__builtin_ctz(s)];
    for (int s = 0; s < full; s++) shortage[s] -= room[s];
    long long all = 0;
    for (int s = 0; s < full; s++) all = max(all, shortage[s]);
    vector<long long> result;
    for (auto [m, t] : questions) {
        long long best = LLONG_MIN;
        for (int s = m; s < full; s = (s + 1) | m) best = max(best, shortage[s]);
        result.push_back(max(all, best + t));
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, g, q;
    cin >> k >> g >> q;
    vector<int> c(k);
    for (int& v : c) cin >> v;
    vector<pair<int, int>> groups(g);
    for (auto& x : groups) cin >> x.first >> x.second;
    vector<pair<int, long long>> questions(q);
    for (auto& x : questions) cin >> x.first >> x.second;
    for (long long v : sentBack(c, groups, questions)) cout << v << '\n';
    return 0;
}
