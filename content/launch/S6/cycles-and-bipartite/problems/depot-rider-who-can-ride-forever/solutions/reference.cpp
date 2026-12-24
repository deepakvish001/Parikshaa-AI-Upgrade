#include <bits/stdc++.h>
using namespace std;

bool canRideForever(int n, const vector<pair<int, int>>& lanes) {
    vector<vector<int>> adj(n + 1);
    for (auto& l : lanes) adj[l.first].push_back(l.second);
    vector<int> color(n + 1, 0), used(n + 1, 0), stack = {1};
    color[1] = 1;
    while (!stack.empty()) {
        int u = stack.back();
        if (used[u] < (int)adj[u].size()) {
            int v = adj[u][used[u]];
            used[u]++;  // viz: lane
            if (color[v] == 1) return true;
            if (color[v] == 0) {
                color[v] = 1;
                stack.push_back(v);
            }
        } else {
            color[u] = 2;
            stack.pop_back();
        }
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> lanes(m);
    for (auto& l : lanes) cin >> l.first >> l.second;
    cout << (canRideForever(n, lanes) ? "FOREVER" : "ENDS") << '\n';
    return 0;
}
