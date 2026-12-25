#include <bits/stdc++.h>
using namespace std;

// edges holds {a, b, w} with camps numbered from 0. Return n scores.
vector<int> bestOutings(const vector<int>& v, const vector<array<int, 3>>& edges) {
    int n = v.size();
    vector<vector<pair<int, int>>> near(n);
    for (const auto& e : edges) {
        near[e[0]].push_back({e[1], e[2]});
        near[e[1]].push_back({e[0], e[2]});
    }
    vector<int> order{0}, parent(n, -1), cost(n, 0), first(n, 0), second(n, 0), up(n, 0);
    for (int i = 0; i < (int)order.size(); i++) {
        int u = order[i];
        for (auto [x, w] : near[u])
            if (x != parent[u]) {
                parent[x] = u;
                cost[x] = w;
                order.push_back(x);
            }
    }
    for (int i = n - 1; i > 0; i--) {
        int u = order[i], p = parent[u];
        int gain = v[u] + first[u] - cost[u];  // viz: down
        if (gain > first[p]) {
            second[p] = first[p];
            first[p] = gain;
        } else if (gain > second[p]) {
            second[p] = gain;
        }
    }
    for (int i = 1; i < n; i++) {
        int u = order[i], p = parent[u];
        int mine = v[u] + first[u] - cost[u];
        int other = mine == first[p] ? second[p] : first[p];
        up[u] = max(0, v[p] + max(other, up[p]) - cost[u]);  // viz: up
    }
    vector<int> answer(n);
    for (int u = 0; u < n; u++) answer[u] = v[u] + max(first[u], up[u]);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    vector<array<int, 3>> edges(n - 1);
    for (auto& e : edges) {
        cin >> e[0] >> e[1] >> e[2];
        e[0]--;
        e[1]--;
    }
    vector<int> answer = bestOutings(v, edges);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
