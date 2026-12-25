#include <bits/stdc++.h>
using namespace std;

// Return the count for waypoints 1..n, in order.
vector<int> heardFlights(int n, const vector<pair<int, int>>& airways, const vector<pair<int, int>>& flights) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : airways) near[u].push_back(v), near[v].push_back(u);
    vector<int> parent(n + 1, 0), depth(n + 1, 0), order = {1};
    for (int k = 0; k < (int)order.size(); k++) {
        int x = order[k];
        for (int y : near[x])
            if (y != parent[x]) parent[y] = x, depth[y] = depth[x] + 1, order.push_back(y);
    }
    vector<int> sub(n + 1, 1), heavy(n + 1, 0), top(n + 1, 1);
    for (int k = n - 1; k > 0; k--) {
        int x = order[k], p = parent[x];
        sub[p] += sub[x];
        if (!heavy[p] || sub[x] > sub[heavy[p]]) heavy[p] = x;
    }
    for (int k = 1; k < n; k++) {
        int x = order[k], p = parent[x];
        top[x] = heavy[p] == x ? top[p] : x;
    }
    vector<int> points(n + 1, 0), lines(n + 1, 0);
    for (auto [s, t] : flights) {
        int a = s, b = t;
        while (top[a] != top[b]) {
            if (depth[top[a]] < depth[top[b]]) b = parent[top[b]];
            else a = parent[top[a]];
        }
        int meet = depth[a] < depth[b] ? a : b;
        points[s]++, points[t]++, points[meet]--, points[parent[meet]]--;
        lines[s]++, lines[t]++, lines[meet] -= 2;
    }
    for (int k = n - 1; k > 0; k--) {
        int x = order[k];
        points[parent[x]] += points[x];
        lines[parent[x]] += lines[x];
    }
    vector<int> heard = points;
    for (int k = 1; k < n; k++) {
        int child = order[k], p = parent[child];
        heard[p] += points[child] - lines[child];
        heard[child] += points[p] - lines[child];  // viz: airway
    }
    return vector<int>(heard.begin() + 1, heard.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> airways(n - 1), flights(q);
    for (auto& [u, v] : airways) cin >> u >> v;
    for (auto& [s, t] : flights) cin >> s >> t;
    for (int x : heardFlights(n, airways, flights)) cout << x << ' ';
    cout << '\n';
    return 0;
}
