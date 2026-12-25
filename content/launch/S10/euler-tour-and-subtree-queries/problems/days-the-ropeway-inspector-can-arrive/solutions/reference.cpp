#include <bits/stdc++.h>
using namespace std;

// parent[u] for u = 2..n. Return the possible day numbers of station v, smallest first.
vector<int> arrivalDays(int n, const vector<int>& parent, int v) {
    vector<vector<int>> kids(n + 1);
    for (int u = 2; u <= n; u++) kids[parent[u]].push_back(u);
    vector<int> order{1}, sz(n + 1, 1), many(n + 1, 0);
    for (int i = 0; i < (int)order.size(); i++)
        for (int c : kids[order[i]]) order.push_back(c);
    for (int i = n - 1; i > 0; i--) sz[parent[order[i]]] += sz[order[i]];
    int before = 0;
    for (int at = v; at != 1; at = parent[at]) {
        for (int c : kids[parent[at]])
            if (c != at) many[sz[c]]++;  // viz: side
        before++;
    }
    static bitset<100001> reach;
    reach.reset();
    reach[0] = 1;
    for (int s = 1; s <= n; s++) {
        for (int left = many[s], part = 1; left > 0; part *= 2) {
            int take = min(part, left);
            reach |= reach << (s * take);  // viz: bundle
            left -= take;
        }
    }
    vector<int> days;
    for (int i = 0; i < n; i++)
        if (reach[i]) days.push_back(before + 1 + i);
    return days;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, v;
    cin >> n >> v;
    vector<int> parent(n + 1, 0);
    for (int u = 2; u <= n; u++) cin >> parent[u];
    for (int d : arrivalDays(n, parent, v)) cout << d << ' ';
    cout << '\n';
}
