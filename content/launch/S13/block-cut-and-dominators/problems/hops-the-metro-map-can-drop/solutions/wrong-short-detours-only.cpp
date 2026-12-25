#include <bits/stdc++.h>
using namespace std;

// lines[i] lists the stations of line i, walkways holds the pairs {u, v}. Return the count.
int spareHops(int n, const vector<vector<int>>& lines, const vector<pair<int, int>>& walkways) {
    int k = (int)lines.size();
    vector<int> line(n + 1, 0), place(n + 1, 0), waiting(n + 1, 0), order;
    vector<vector<int>> into(n + 1), out(n + 1), ends(n + 1);
    vector<pair<int, int>> arrows;
    for (int i = 0; i < k; i++)
        for (int j = 0; j < (int)lines[i].size(); j++) {
            line[lines[i][j]] = i;
            place[lines[i][j]] = j;
            if (j) arrows.push_back({lines[i][j - 1], lines[i][j]});
        }
    arrows.insert(arrows.end(), walkways.begin(), walkways.end());
    for (auto [u, v] : arrows) {
        out[u].push_back(v);
        into[v].push_back(u);
        waiting[v]++;
    }
    for (int v = 1; v <= n; v++)
        if (waiting[v] == 0) order.push_back(v);
    for (int i = 0; i < (int)order.size(); i++)
        for (int v : out[order[i]])
            if (--waiting[v] == 0) order.push_back(v);
    for (int v : order)
        for (int u : into[v]) ends[u].push_back(v);
    int far = n + 1, spare = 0;
    vector<vector<int>> first(n + 1);
    for (int i = n - 1; i >= 0; i--) {
        int u = order[i];
        vector<int> mine(k, far);
        for (int v : ends[u]) {
            int known = mine[line[v]];  // viz: arrow
            if (known <= place[v]) {
                spare++;
                continue;
            }
            for (int j = 0; j < k; j++) mine[j] = min(mine[j], first[v][j]);
        }
        fill(mine.begin(), mine.end(), far);
        for (int v : ends[u]) mine[line[v]] = min(mine[line[v]], place[v]);
        mine[line[u]] = place[u];
        first[u] = mine;
    }
    return spare;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    cin >> n >> k >> m;
    vector<vector<int>> lines(k);
    for (auto& stations : lines) {
        int len;
        cin >> len;
        stations.resize(len);
        for (int& v : stations) cin >> v;
    }
    vector<pair<int, int>> walkways(m);
    for (auto& [u, v] : walkways) cin >> u >> v;
    cout << spareHops(n, lines, walkways) << '\n';
    return 0;
}
