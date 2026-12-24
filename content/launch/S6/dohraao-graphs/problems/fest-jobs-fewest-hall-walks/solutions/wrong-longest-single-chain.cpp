#include <bits/stdc++.h>
using namespace std;

int fewestWalks(int n, const vector<int>& hall, const vector<pair<int, int>>& rules) {
    vector<vector<int>> adj(n);
    vector<int> waits(n, 0);
    for (auto [a, b] : rules) {
        adj[a - 1].push_back(b - 1);
        waits[b - 1]++;
    }
    vector<int> order, change(n, 0), rest = waits;
    for (int i = 0; i < n; i++)
        if (rest[i] == 0) order.push_back(i);
    int most = 0;
    for (size_t h = 0; h < order.size(); h++) {
        int u = order[h];
        most = std::max(most, change[u]);
        for (int v : adj[u]) {
            change[v] = std::max(change[v], change[u] + (hall[u] != hall[v]));
            if (--rest[v] == 0) order.push_back(v);
        }
    }
    if ((int)order.size() < n) return -1;
    return most;
    int best = -1;
    for (int first = 1; first <= 2; first++) {
        vector<int> left = waits, ready[3];
        for (int i = 0; i < n; i++)
            if (left[i] == 0) ready[hall[i]].push_back(i);
        int at = first, walks = 0, done = 0;
        while (!ready[1].empty() || !ready[2].empty()) {
            if (ready[at].empty()) {
                at = 3 - at;
                walks++;
            }
            int u = ready[at].back();
            ready[at].pop_back();
            done++;  // viz: job
            for (int v : adj[u])
                if (--left[v] == 0) ready[hall[v]].push_back(v);
        }
        if (done == n && (best < 0 || walks < best)) best = walks;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> hall(n);
    for (int& x : hall) cin >> x;
    vector<pair<int, int>> rules(m);
    for (auto& e : rules) cin >> e.first >> e.second;
    cout << fewestWalks(n, hall, rules) << '\n';
    return 0;
}
