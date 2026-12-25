#include <bits/stdc++.h>
using namespace std;

// stock[j] costumes of kind j; groups[i] = {count, mask}. Return one answer per ask.
vector<long long> moreHires(int m, const vector<long long>& stock, const vector<pair<int, int>>& groups, const vector<int>& asks) {
    int size = 1 << m;
    vector<long long> have(size, 0), need(size, 0), spare(size, 0);
    for (int t = 1; t < size; t++) have[t] = have[t & (t - 1)] + stock[__builtin_ctz(t)];
    for (auto& g : groups) need[g.second] += g.first;
    for (int j = 0; j < m; j++)
        for (int t = 0; t < size; t++)
            if (t >> j & 1) need[t] += need[t ^ (1 << j)];
    bool ok = true;
    for (int t = 0; t < size; t++) {
        spare[t] = have[t] - need[t];  // viz: spare
        if (spare[t] < 0) ok = false;
    }
    if (!ok) return vector<long long>(asks.size(), -1);
    for (int j = 0; j < m; j++)
        for (int t = 0; t < size; t++)
            if (!(t >> j & 1)) spare[t] = std::min(spare[t], spare[t | (1 << j)]);  // viz: low
    vector<long long> out;
    for (int a : asks) out.push_back((int)spare[a]);  // viz: out
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, q;
    cin >> m >> n >> q;
    vector<long long> stock(m);
    for (auto& s : stock) cin >> s;
    vector<pair<int, int>> groups(n);
    for (auto& g : groups) cin >> g.first >> g.second;
    vector<int> asks(q);
    for (int& a : asks) cin >> a;
    for (long long v : moreHires(m, stock, groups, asks)) cout << v << ' ';
    cout << '\n';
    return 0;
}
