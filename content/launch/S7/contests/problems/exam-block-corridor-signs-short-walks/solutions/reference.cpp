#include <bits/stdc++.h>
using namespace std;

// arrows holds pairs {a, b}: the arrow of that corridor points from a to b. Return the fewest repaints.
int fewestTurns(int n, int k, const vector<pair<int, int>>& arrows) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto [a, b] : arrows) {
        near[a].push_back({b, 0});
        near[b].push_back({a, 1});
    }
    vector<int> parent(n + 1, 0), way(n + 1, 0), order{1};
    for (int i = 0; i < (int)order.size(); i++) {
        int u = order[i];
        for (auto [v, turned] : near[u])
            if (v != parent[u]) {
                parent[v] = u;
                way[v] = turned;
                order.push_back(v);
            }
    }
    int size = k + 1;
    const int far = 1000000000;
    vector<vector<int>> cost(n + 1, vector<int>(size, 0));
    vector<int> below(size), above(size);
    for (int i = n - 1; i > 0; i--) {
        int v = order[i], u = parent[v];
        int low = far;
        for (int x = 0; x < size; x++) {
            below[x] = low;
            low = min(low, cost[v][x]);
        }
        low = far;
        for (int x = size - 1; x >= 0; x--) {
            above[x] = low;
            low = min(low, cost[v][x]);
        }
        for (int x = 0; x < size; x++) {
            if (way[v] == 0) cost[u][x] += min(above[x], below[x] + 1);
            else cost[u][x] += min(below[x], above[x] + 1);
        }  // viz: join
    }
    return *min_element(cost[1].begin(), cost[1].end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<pair<int, int>> arrows(n - 1);
    for (auto& [a, b] : arrows) cin >> a >> b;
    cout << fewestTurns(n, k, arrows) << '\n';
    return 0;
}
