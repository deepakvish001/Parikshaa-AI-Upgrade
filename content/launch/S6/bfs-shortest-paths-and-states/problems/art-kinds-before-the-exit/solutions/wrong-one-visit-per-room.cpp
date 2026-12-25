#include <bits/stdc++.h>
using namespace std;

// kind[i] is the art of room i (0 = none). Return the fewest doors, or -1.
int fewestDoors(int n, const vector<pair<int, int>>& doors, const vector<int>& kind, int k) {
    vector<vector<int>> adj(n + 1);
    for (auto [a, b] : doors) {
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    vector<int> bit(n + 1, 0);
    for (int i = 1; i <= n; i++)
        if (kind[i]) bit[i] = 1 << (kind[i] - 1);
    vector<int> d((n + 1) * 256, -1);
    int start = 256 + bit[1];
    d[start] = 0;
    vector<int> order = {start};
    for (size_t head = 0; head < order.size(); head++) {
        int state = order[head], u = state / 256, seen = state % 256;
        if (u == n && __builtin_popcount(seen) >= k) return d[state];
        for (int v : adj[u]) {
            int nxt = v * 256 + (seen | bit[v]);
            bool used = false;
            for (int s = 0; s < 256; s++) used = used || d[v * 256 + s] >= 0;
            if (!used) {
                d[nxt] = d[state] + 1;  // viz: door
                order.push_back(nxt);
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> kind(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> kind[i];
    vector<pair<int, int>> doors(m);
    for (auto& p : doors) cin >> p.first >> p.second;
    cout << fewestDoors(n, doors, kind, k) << '\n';
    return 0;
}
