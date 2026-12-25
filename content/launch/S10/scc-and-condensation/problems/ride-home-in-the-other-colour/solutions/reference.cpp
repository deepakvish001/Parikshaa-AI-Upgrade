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
// edges has pairs {u, v} for the ropeways u -> v. Return the number of lucky villages.
int oddHomes(int n, const vector<pair<int, int>>& edges) {
    vector<vector<int>> adj(n + 1);
    for (auto& [u, v] : edges) adj[u].push_back(v);
    vector<int> comp;
    int total = makeGroups(n, adj, comp);
    vector<int> colour(n + 1, -1), size(total, 0), todo;
    for (int start = 1; start <= n; start++) {
        size[comp[start]]++;
        if (colour[start] >= 0) continue;
        colour[start] = 0;
        todo.push_back(start);
        while (!todo.empty()) {
            int u = todo.back();
            todo.pop_back();
            for (int v : adj[u])
                if (comp[v] == comp[u] && colour[v] < 0) {
                    colour[v] = 1 - colour[u];
                    todo.push_back(v);
                }
        }
    }
    vector<int> lucky(total, 0);
    for (auto& [u, v] : edges)
        if (comp[u] == comp[v]) {
            lucky[comp[u]] |= colour[u] == colour[v];  // viz: road
        }
    int answer = 0;
    for (int c = 0; c < total; c++)
        if (lucky[c]) answer += size[c];
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> edges(m);
    for (auto& [u, v] : edges) cin >> u >> v;
    cout << oddHomes(n, edges) << '\n';
    return 0;
}
