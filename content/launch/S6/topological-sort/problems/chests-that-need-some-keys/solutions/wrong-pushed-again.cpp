#include <bits/stdc++.h>
using namespace std;

// need[i] is k of chest i + 1; keys holds {u, v}. Return the chests in order.
vector<int> openChests(const vector<int>& need, const vector<pair<int, int>>& keys) {
    int n = need.size();
    vector<vector<int>> inside(n + 1);
    for (auto [u, v] : keys) inside[u].push_back(v);
    vector<int> left(n + 1, 0), order;
    priority_queue<int, vector<int>, greater<int>> ready;
    for (int c = 1; c <= n; c++) {
        left[c] = need[c - 1];
        if (left[c] == 0) ready.push(c);
    }
    while (!ready.empty()) {
        int chest = ready.top();
        ready.pop();
        order.push_back(chest);  // viz: open
        for (int v : inside[chest])
            if (--left[v] <= 0 && need[v - 1] > 0) ready.push(v);
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> need(n);
    for (auto& k : need) cin >> k;
    vector<pair<int, int>> keys(m);
    for (auto& p : keys) cin >> p.first >> p.second;
    vector<int> order = openChests(need, keys);
    cout << order.size() << '\n';
    for (int c : order) cout << c << ' ';
    if (!order.empty()) cout << '\n';
    return 0;
}
