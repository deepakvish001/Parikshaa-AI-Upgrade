#include <bits/stdc++.h>
using namespace std;

// Announcement i: from minute start[i] the flight boards at gate[i].
int earliestBoarding(int n, const vector<pair<int, int>>& edges, int s, int E, const vector<int>& start, const vector<int>& gate) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : edges) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> dist(2 * n + 2, -1), order = {2 * s};
    dist[2 * s] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int v = order[head] >> 1;
        int d = dist[order[head]] + 1;  // viz: pop
        for (int w : near[v]) {
            int nxt = 2 * w + (d & 1);
            if (dist[nxt] < 0) {
                dist[nxt] = d;
                order.push_back(nxt);
            }
        }
    }
    int k = start.size();
    for (int i = 0; i < k; i++) {
        int last = i == k - 1 ? E : std::min(E, start[i + 1] - 1);
        int best = -1;
        for (int p = 0; p < 2; p++) {
            int d = dist[2 * gate[i] + p];
            if (d < 0) continue;
            int t = std::max(d, start[i]);
            if (t % 2 != p) t++;
            if (t <= last && (best < 0 || t < best)) best = t;
        }
        if (best >= 0) return best;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, s, E;
    cin >> n >> m >> k >> s >> E;
    vector<pair<int, int>> edges(m);
    for (auto& [u, v] : edges) cin >> u >> v;
    vector<int> start(k), gate(k);
    for (int i = 0; i < k; i++) cin >> start[i] >> gate[i];
    cout << earliestBoarding(n, edges, s, E, start, gate) << '\n';
    return 0;
}
