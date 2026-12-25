#include <bits/stdc++.h>
using namespace std;

// rules holds {u, v}: gate u before gate v. Return the order.
vector<int> openOrder(int n, const vector<pair<int, int>>& rules) {
    vector<vector<int>> after(n + 1);
    vector<int> waiting(n + 1, 0);
    for (auto [u, v] : rules) {
        after[u].push_back(v);
        waiting[v]++;
    }
    priority_queue<int, vector<int>, greater<int>> ready;
    for (int g = 1; g <= n; g++)
        if (waiting[g] == 0) ready.push(g);
    vector<int> order;
    while (!ready.empty()) {
        int gate = ready.top();
        ready.pop();
        order.push_back(gate);  // viz: open
        for (int v : after[gate])
            if (--waiting[v] == 0) ready.push(v);
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    for (int g : openOrder(n, rules)) cout << g << ' ';
    cout << '\n';
    return 0;
}
