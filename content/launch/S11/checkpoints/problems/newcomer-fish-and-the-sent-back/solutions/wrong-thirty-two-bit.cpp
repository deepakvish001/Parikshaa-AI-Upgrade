#include <bits/stdc++.h>
using namespace std;

vector<long long> sentBack(const vector<int>& c, const vector<pair<int, int>>& groups, const vector<pair<int, long long>>& questions) {
    int k = c.size(), full = 1 << k;
    vector<long long> shortage(full, 0);
    vector<int> small(full, 0);
    for (auto [mask, amount] : groups) small[mask] = (int)((unsigned)small[mask] + (unsigned)amount);
    for (int j = 0; j < k; j++)
        for (int s = 0; s < full; s++)
            if (s >> j & 1) small[s] = (int)((unsigned)small[s] + (unsigned)small[s ^ (1 << j)]);
    for (int s = 0; s < full; s++) shortage[s] = small[s];
    vector<long long> room(full, 0);
    for (int s = 1; s < full; s++) room[s] = room[s & (s - 1)] + c[__builtin_ctz(s)];
    for (int s = 0; s < full; s++) shortage[s] -= room[s];
    for (int j = 0; j < k; j++) {
        for (int s = 0; s < full; s++)
            if (!(s >> j & 1)) shortage[s] = max(shortage[s], shortage[s | (1 << j)]);  // viz: pull
    }
    vector<long long> result;
    for (auto [m, t] : questions) result.push_back(max(shortage[0], shortage[m] + t));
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
