#include <bits/stdc++.h>
using namespace std;

// w[1..n]; ropeway i joins u[i] and v[i]. Return {earning, stalls}.
pair<long long, long long> bestStalls(int n, const vector<int>& w, const vector<int>& u, const vector<int>& v) {
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        adj[u[i]].push_back(v[i]);
        adj[v[i]].push_back(u[i]);
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (int at = 0; at < (int)order.size(); at++) {
        int x = order[at];
        for (int y : adj[x])
            if (y != parent[x]) {
                parent[y] = x;
                order.push_back(y);
            }
    }
    const long long big = 100000;
    vector<long long> none(n + 1, 0), alone(n + 1, 0), gain(n + 1, -1000000000000000000LL);
    for (int x = 1; x <= n; x++) alone[x] = w[x] * big - 1;
    for (int at = n - 1; at >= 1; at--) {
        int c = order[at], p = parent[c];
        long long paired = alone[c] + gain[c];
        none[p] += max({none[c], alone[c], paired});  // viz: skip
        gain[p] = max(gain[p], alone[c] - none[c]);
        alone[p] += none[c];  // viz: open
    }
    vector<int> by(n), taken(n + 1, 0), near(n + 1, 0);
    for (int i = 0; i < n; i++) by[i] = i + 1;
    stable_sort(by.begin(), by.end(), [&](int a, int b) { return w[a] > w[b]; });
    long long money = 0, stalls = 0;
    for (int x : by) {
        if (w[x] == 0 || near[x] > 1) continue;
        bool fine = true;
        for (int y : adj[x])
            if (taken[y] && near[y] >= 1) fine = false;
        if (!fine) continue;
        taken[x] = 1;
        money += w[x];
        stalls++;
        for (int y : adj[x]) near[y]++;
    }
    return {money, stalls};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n + 1, 0), u(n - 1), v(n - 1);
    for (int i = 1; i <= n; i++) cin >> w[i];
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    auto [money, stalls] = bestStalls(n, w, u, v);
    cout << money << ' ' << stalls << '\n';
    return 0;
}
