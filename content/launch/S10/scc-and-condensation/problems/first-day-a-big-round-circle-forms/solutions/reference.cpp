#include <bits/stdc++.h>
using namespace std;

// Tarjan without recursion. A road between two groups goes from the larger number to the smaller.
int makeGroups(int n, const vector<vector<int>>& adj, vector<int>& comp) {
    vector<int> seen(n + 1, 0), low(n + 1, 0), ptr(n + 1, 0), work, held;
    comp.assign(n + 1, -1);
    int timer = 0, total = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = low[start] = ++timer;
        held.push_back(start);
        work.push_back(start);
        while (!work.empty()) {
            int u = work.back();
            if (ptr[u] < (int)adj[u].size()) {
                int v = adj[u][ptr[u]++];
                if (!seen[v]) {
                    seen[v] = low[v] = ++timer;
                    held.push_back(v);
                    work.push_back(v);
                } else if (comp[v] < 0 && seen[v] < low[u]) {
                    low[u] = seen[v];
                }
            } else {
                work.pop_back();
                if (!work.empty() && low[u] < low[work.back()]) low[work.back()] = low[u];
                if (low[u] == seen[u]) {
                    int x;
                    do {
                        x = held.back();
                        held.pop_back();
                        comp[x] = total;
                    } while (x != u);
                    total++;
                }
            }
        }
    }
    return total;
}
int largestCircle(int n, const vector<pair<int, int>>& edges, int day) {
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < day; i++) adj[edges[i].first].push_back(edges[i].second);
    vector<int> comp;
    int total = makeGroups(n, adj, comp);
    vector<int> size(total, 0);
    for (int x = 1; x <= n; x++) size[comp[x]]++;
    return *max_element(size.begin(), size.end());
}

// edges[i] is the track {u, v} that opens on day i + 1. Return the day, or -1.
int firstDay(int n, int k, const vector<pair<int, int>>& edges) {
    int m = edges.size();
    int low = 1, high = m + 1;
    while (low < high) {
        int mid = (low + high) / 2;
        if (largestCircle(n, edges, mid) >= k) {  // viz: try
            high = mid;
        } else {
            low = mid + 1;
        }
    }
    return low <= m ? low : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> edges(m);
    for (auto& [u, v] : edges) cin >> u >> v;
    cout << firstDay(n, k, edges) << '\n';
    return 0;
}
