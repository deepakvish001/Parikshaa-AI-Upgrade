#include <bits/stdc++.h>
using namespace std;

// rows[i][j] is '1' when i and j are partners. Return a string of 0 and 1.
string splitShifts(int n, const vector<string>& rows) {
    vector<bitset<600>> adj(n);
    bitset<600> odd, ones;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++)
            if (rows[i][j] == '1') adj[i].set(j);
        if (adj[i].count() % 2) odd.set(i);
    }
    vector<int> gone;
    vector<bitset<600>> removed;
    while (odd.any()) {
        int v = 0;
        while (!odd[v]) v++;
        bitset<600> near = adj[v];
        for (int u = 0; u < n; u++) {
            if (!near[u]) continue;
            adj[u] ^= near;
            adj[u].flip(u);
            adj[u].reset(v);
        }
        odd ^= near;
        odd.reset(v);
        gone.push_back(v);  // viz: peel
        removed.push_back(near);
    }
    string side(n, '0');
    for (int k = (int)gone.size() - 1; k >= 0; k--) {
        int v = gone[k];
        if ((removed[k] & ones).count() % 2 == 0) {
            side[v] = '1';  // viz: put
            ones.set(v);
        } else {
            side[v] = '0';  // viz: other
        }
    }
    return side;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> rows(n);
    for (auto& r : rows) cin >> r;
    cout << splitShifts(n, rows) << '\n';
    return 0;
}
