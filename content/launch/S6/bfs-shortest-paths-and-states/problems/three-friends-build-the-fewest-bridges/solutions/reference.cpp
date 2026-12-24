#include <bits/stdc++.h>
using namespace std;

// links[i] = {a, b, w}. Return the fewest new bridges, or -1.
int fewestBridges(int n, const vector<array<int, 3>>& links, int x, int y, int z) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (auto& l : links) {
        adj[l[0]].push_back({l[1], l[2]});
        adj[l[1]].push_back({l[0], l[2]});
    }
    const int big = 1000000000;
    vector<int> total(n + 1, 0);
    for (int who : {x, y, z}) {
        vector<int> cost(n + 1, big);
        cost[who] = 0;
        deque<int> queue = {who};
        while (!queue.empty()) {
            int u = queue.front();
            queue.pop_front();
            for (auto [v, w] : adj[u]) {
                if (cost[u] + w < cost[v]) {
                    cost[v] = cost[u] + w;
                    if (w) queue.push_back(v);
                    else queue.push_front(v);
                }
            }
        }
        for (int u = 1; u <= n; u++) {
            total[u] = min(big, total[u] + cost[u]);  // viz: add
        }
    }
    int best = *min_element(total.begin() + 1, total.end());
    return best < big ? best : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, x, y, z;
    cin >> n >> m >> x >> y >> z;
    vector<array<int, 3>> links(m);
    for (auto& l : links) cin >> l[0] >> l[1] >> l[2];
    cout << fewestBridges(n, links, x, y, z) << '\n';
    return 0;
}
