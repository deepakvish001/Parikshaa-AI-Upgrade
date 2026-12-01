#include <bits/stdc++.h>
using namespace std;

int n, k;
vector<vector<int>> adj;  // adj[v]: papers that clash with v

// allowed[v]: bitmask of the free days of paper v (bit d - 1 for day d).
// Return the day of every paper (days count from 1).
vector<int> planDays(const vector<int>& allowed) {
    // TODO: your code here
    return vector<int>(n, 0);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    int m;
    cin >> n >> k >> m;
    vector<int> allowed(n, 0);
    for (int v = 0; v < n; v++) {
        int c;
        cin >> c;
        while (c--) {
            int d;
            cin >> d;
            allowed[v] |= 1 << (d - 1);
        }
    }
    adj.assign(n, {});
    for (int e = 0; e < m; e++) {
        int u, v;
        cin >> u >> v;
        u--, v--;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> d = planDays(allowed);
    for (int v = 0; v < n; v++) cout << d[v] << (v + 1 < n ? ' ' : '\n');
    return 0;
}
