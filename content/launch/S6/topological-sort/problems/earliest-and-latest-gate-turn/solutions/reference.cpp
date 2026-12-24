#include <bits/stdc++.h>
using namespace std;

// rules holds {u, v}. Return {earliest, latest} for gates 1..n.
vector<pair<int, int>> turnRange(int n, const vector<pair<int, int>>& rules) {
    vector<vector<int>> after(n + 1);
    vector<int> waiting(n + 1, 0), order;
    for (auto [u, v] : rules) {
        after[u].push_back(v);
        waiting[v]++;
    }
    for (int g = 1; g <= n; g++)
        if (waiting[g] == 0) order.push_back(g);
    vector<bitset<5001>> above(n + 1), below(n + 1);
    for (size_t i = 0; i < order.size(); i++) {
        int g = order[i];
        for (int v : after[g]) {
            above[v] |= above[g];
            above[v].set(g);
            if (--waiting[v] == 0) order.push_back(v);
        }
    }
    vector<pair<int, int>> result(n);
    for (int i = n - 1; i >= 0; i--) {
        int g = order[i];
        for (int v : after[g]) {
            below[g] |= below[v];
            below[g].set(v);
        }
        int early = above[g].count() + 1;
        result[g - 1] = {early, n - (int)below[g].count()};  // viz: range
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    for (auto [a, b] : turnRange(n, rules)) cout << a << ' ' << b << '\n';
    return 0;
}
