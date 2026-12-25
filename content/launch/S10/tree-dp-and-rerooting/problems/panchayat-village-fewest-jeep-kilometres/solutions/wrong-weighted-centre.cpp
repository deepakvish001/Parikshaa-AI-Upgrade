#include <bits/stdc++.h>
using namespace std;

// people[1..n]; road i joins u[i] and v[i], len[i] km. Return {village, cost}.
pair<int, long long> meetingVillage(int n, int k, const vector<int>& people, const vector<int>& u, const vector<int>& v, const vector<int>& len) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        adj[u[i]].push_back({v[i], len[i]});
        adj[v[i]].push_back({u[i], len[i]});
    }
    vector<int> parent(n + 1, 0), up(n + 1, 0), order = {1};
    for (int at = 0; at < (int)order.size(); at++) {
        int x = order[at];
        for (auto [y, w] : adj[x])
            if (y != parent[x]) {
                parent[y] = x;
                up[y] = w;
                order.push_back(y);
            }
    }
    vector<long long> below(people.begin(), people.end()), cost(n + 1, 0);
    for (int at = n - 1; at >= 1; at--) {
        int x = order[at];
        below[parent[x]] += below[x];
        cost[1] += up[x] * ((below[x] + k - 1) / k);  // viz: gather
    }
    long long total = below[1];
    int best = 1;
    for (int at = 1; at < n; at++) {
        int x = order[at];
        cost[x] = cost[parent[x]] + up[x] * ((total - below[x] + k - 1) / k - (below[x] + k - 1) / k);  // viz: move
    }
    vector<long long> heavy(n + 1, 0);
    for (int x = 1; x <= n; x++) heavy[x] = total - below[x];
    for (int x = 2; x <= n; x++) heavy[parent[x]] = max(heavy[parent[x]], below[x]);
    for (int x = 2; x <= n; x++)
        if (heavy[x] < heavy[best]) best = x;
    return {best, cost[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> people(n + 1, 0), u(n - 1), v(n - 1), len(n - 1);
    for (int i = 1; i <= n; i++) cin >> people[i];
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> len[i];
    auto [village, cost] = meetingVillage(n, k, people, u, v, len);
    cout << village << ' ' << cost << '\n';
    return 0;
}
