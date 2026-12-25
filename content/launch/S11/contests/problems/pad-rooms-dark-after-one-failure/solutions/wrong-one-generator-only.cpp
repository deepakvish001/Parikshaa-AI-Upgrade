#include <bits/stdc++.h>
using namespace std;

vector<int> darkRooms(int n, const vector<int>& generators, const vector<pair<int, int>>& lines) {
    vector<vector<int>> near(n + 1);
    for (int g : vector<int>(generators.begin(), generators.begin() + 1)) {
        near[0].push_back(g);
        near[g].push_back(0);
    }
    for (auto [a, b] : lines) {
        near[a].push_back(b);
        near[b].push_back(a);
    }
    vector<int> entry(n + 1, 0), low(n + 1, 0), sz(n + 1, 1), lost(n + 1, 0), used(n + 1, 0), st = {0};
    entry[0] = low[0] = 1;
    int clock = 1;
    while (!st.empty()) {
        int u = st.back();
        if (used[u] < (int)near[u].size()) {
            int v = near[u][used[u]++];
            if (!entry[v]) {
                entry[v] = low[v] = ++clock;
                st.push_back(v);
            } else if (entry[v] < low[u]) {
                low[u] = entry[v];
            }
        } else {
            st.pop_back();
            if (st.empty()) break;
            int p = st.back();
            low[p] = min(low[p], low[u]);
            sz[p] += sz[u];
            if (low[u] >= entry[p]) lost[p] += sz[u];  // viz: child
        }
    }
    return vector<int>(lost.begin() + 1, lost.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> generators(k);
    for (int& g : generators) cin >> g;
    vector<pair<int, int>> lines(m);
    for (auto& [a, b] : lines) cin >> a >> b;
    for (int x : darkRooms(n, generators, lines)) cout << x << ' ';
    cout << '\n';
    return 0;
}
