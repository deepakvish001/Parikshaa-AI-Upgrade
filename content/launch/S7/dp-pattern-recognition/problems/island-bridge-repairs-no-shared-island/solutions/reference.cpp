#include <bits/stdc++.h>
using namespace std;

long long bestRepairs(int n, const vector<array<int, 3>>& bridges) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& b : bridges) {
        near[b[0]].push_back({b[1], b[2]});
        near[b[1]].push_back({b[0], b[2]});
    }
    vector<int> order = {1}, parent(n + 1, 0);
    for (int i = 0; i < (int)order.size(); i++) {
        int u = order[i];
        for (auto& [v, s] : near[u])
            if (v != parent[u]) {
                parent[v] = u;
                order.push_back(v);
            }
    }
    vector<long long> spare(n + 1, 0), best(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        int u = order[i];
        long long gain = 0;
        for (auto& [v, s] : near[u])
            if (v != parent[u]) {
                spare[u] += best[v];
                gain = max(gain, spare[v] + s - best[v]);
            }
        best[u] = spare[u] + gain;  // viz: island
    }
    return best[1];
}

int main() {
    int n;
    cin >> n;
    vector<array<int, 3>> bridges(n - 1);
    for (auto& b : bridges) cin >> b[0] >> b[1] >> b[2];
    cout << bestRepairs(n, bridges) << '\n';
    return 0;
}
