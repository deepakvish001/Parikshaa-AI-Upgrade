#include <bits/stdc++.h>
using namespace std;

// p[i-1] and bay[i-1] belong to junction i. Return the minute, or -1.
int earliestMinute(int n, const vector<int>& p, const vector<int>& bay, const vector<pair<int, int>>& edges) {
    vector<vector<int>> adj(n);
    for (auto [u, v] : edges) {
        adj[u - 1].push_back(v - 1);
        adj[v - 1].push_back(u - 1);
    }
    for (int u = 0; u < n; u++)
        if (bay[u]) adj[u].push_back(u);
    vector<char> seen(60 * n, 0);
    seen[0] = 1;
    vector<int> front = {0}, after;
    for (int minute = 0; !front.empty(); minute++) {
        int phase = (minute + 1) % 60;
        after.clear();
        for (int u : front) {  // viz: visit
            for (int v : adj[u]) {
                if ((p[v] && (minute + 1) % p[v] == p[v] - 1) || seen[(minute + 1) % 6 * n + v]) continue;
                if (v == n - 1) return minute + 1;
                seen[(minute + 1) % 6 * n + v] = 1;
                after.push_back(v);
            }
        }
        front.swap(after);
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> p(n), bay(n);
    for (auto& x : p) cin >> x;
    for (auto& x : bay) cin >> x;
    vector<pair<int, int>> edges(m);
    for (auto& e : edges) cin >> e.first >> e.second;
    cout << earliestMinute(n, p, bay, edges) << '\n';
    return 0;
}
