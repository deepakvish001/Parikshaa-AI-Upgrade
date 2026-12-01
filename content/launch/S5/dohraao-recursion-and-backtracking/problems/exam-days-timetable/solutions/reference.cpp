#include <bits/stdc++.h>
using namespace std;

int n, k;
vector<int> options, dayOf;
vector<vector<int>> adj;

// Place the `left` papers still without a day. Returns true when every paper has a day.
bool fill(int left) {
    if (left == 0) return true;
    // Most constrained first: the unplaced paper with the fewest options (smaller number on a tie).
    int v = -1;
    for (int u = 0; u < n; u++)
        if (dayOf[u] == 0 && (v == -1 || __builtin_popcount(options[u]) < __builtin_popcount(options[v]))) v = u;
    int choices = __builtin_popcount(options[v]);  // viz: pick
    (void)choices;
    for (int d = 1; d <= k; d++) {
        int bit = 1 << (d - 1);
        if (!(options[v] & bit)) continue;
        dayOf[v] = d;  // viz: place
        // Forward check: neighbours that are not placed lose day d.
        vector<int> changed;
        bool dead = false;
        for (int u : adj[v]) {
            if (dayOf[u] == 0 && (options[u] & bit)) {
                options[u] ^= bit;
                changed.push_back(u);
                if (options[u] == 0) dead = true;
            }
        }
        if (!dead && fill(left - 1)) return true;
        // Day d did not work for paper v: give the neighbours their day back.
        for (int u : changed) options[u] |= bit;
        dayOf[v] = 0;  // viz: undo
    }
    return false;
}

vector<int> planDays(const vector<int>& allowed) {
    options = allowed;
    dayOf.assign(n, 0);
    fill(n);
    return dayOf;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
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
