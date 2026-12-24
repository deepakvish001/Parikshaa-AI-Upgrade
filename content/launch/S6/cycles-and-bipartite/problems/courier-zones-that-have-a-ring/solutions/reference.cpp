#include <bits/stdc++.h>
using namespace std;

int ringZones(int n, const vector<pair<int, int>>& roads) {
    vector<vector<int>> adj(n + 1);
    for (auto& r : roads) {
        adj[r.first].push_back(r.second);
        adj[r.second].push_back(r.first);
    }
    vector<int> seen(n + 1, 0), stack;
    int ringed = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = 1;
        stack.push_back(start);
        long long hubs = 0, ends = 0;
        while (!stack.empty()) {
            int u = stack.back();
            stack.pop_back();
            hubs++;
            ends += adj[u].size();  // viz: pop
            for (int v : adj[u])
                if (!seen[v]) {
                    seen[v] = 1;
                    stack.push_back(v);
                }
        }
        if (ends >= 2 * hubs) ringed++;
    }
    return ringed;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    cout << ringZones(n, roads) << '\n';
    return 0;
}
