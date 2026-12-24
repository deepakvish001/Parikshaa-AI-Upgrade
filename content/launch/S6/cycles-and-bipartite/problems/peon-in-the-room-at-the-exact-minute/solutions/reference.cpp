#include <bits/stdc++.h>
using namespace std;

string canBeThere(int n, const vector<pair<int, int>>& corridors, const vector<pair<int, int>>& bells) {
    vector<vector<int>> adj(n + 1);
    for (auto& c : corridors) {
        adj[c.first].push_back(c.second);
        adj[c.second].push_back(c.first);
    }
    vector<int> best(2 * n + 2, -1), order = {2};
    best[2] = 0;
    for (size_t i = 0; i < order.size(); i++) {
        int state = order[i];
        int u = state / 2, p = state % 2;
        for (int v : adj[u]) {
            int nxt = 2 * v + 1 - p;
            if (best[nxt] < 0) {
                best[nxt] = best[state] + 1;  // viz: reach
                order.push_back(nxt);
            }
        }
    }
    string out;
    for (auto& bell : bells) {
        int first = best[2 * bell.first + bell.second % 2];
        bool ok = first >= 0 && first <= bell.second && (bell.second == 0 || !adj[1].empty());
        out += ok ? 'Y' : 'N';
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> corridors(m), bells(q);
    for (auto& c : corridors) cin >> c.first >> c.second;
    for (auto& b : bells) cin >> b.first >> b.second;
    cout << canBeThere(n, corridors, bells) << '\n';
    return 0;
}
