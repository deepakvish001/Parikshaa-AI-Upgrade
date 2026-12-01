#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): plain backtracking in paper order 1, 2, 3, ...; each paper takes the first free day
// that no earlier paper it clashes with has. It is correct, but when the papers that settle everything
// come last, a wrong early guess is found out only at the end, and the search tries about 2^30 mixes.
int n, k;
vector<int> allowedMask, dayOf;
vector<vector<int>> adj;

bool place(int v) {
    if (v == n) return true;
    for (int d = 1; d <= k; d++) {
        if (!(allowedMask[v] >> (d - 1) & 1)) continue;
        bool ok = true;
        for (int u : adj[v])
            if (u < v && dayOf[u] == d) { ok = false; break; }
        if (!ok) continue;
        dayOf[v] = d;
        if (place(v + 1)) return true;
        dayOf[v] = 0;
    }
    return false;
}

int main() {
    int m;
    cin >> n >> k >> m;
    allowedMask.assign(n, 0);
    for (int v = 0; v < n; v++) {
        int c;
        cin >> c;
        while (c--) {
            int d;
            cin >> d;
            allowedMask[v] |= 1 << (d - 1);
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
    dayOf.assign(n, 0);
    place(0);
    for (int v = 0; v < n; v++) cout << dayOf[v] << (v + 1 < n ? ' ' : '\n');
    return 0;
}
