#include <bits/stdc++.h>
using namespace std;

// Return {island, rides} for the closest doctor island, or {-1, -1}.
pair<int, int> nearestDoctor(int n, const vector<int>& u, const vector<int>& v, int s, const vector<int>& d) {
    vector<vector<int>> ferry(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        ferry[u[i]].push_back(v[i]);
        ferry[v[i]].push_back(u[i]);
    }
    vector<int> rides(n + 1, -1), order{s};
    rides[s] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int x = order[head];
        for (int y : ferry[x])  // viz: visit
            if (rides[y] < 0) {
                rides[y] = rides[x] + 1;
                order.push_back(y);
            }
    }
    pair<int, int> best{-1, -1};
    for (int c : d) {
        if (rides[c] < 0) continue;
        if (best.first < 0 || rides[c] < best.second || (rides[c] == best.second && c < best.first)) best = {c, rides[c]};
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, k;
    cin >> n >> m >> s >> k;
    vector<int> d(k), u(m), v(m);
    for (int& c : d) cin >> c;
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    auto [island, count] = nearestDoctor(n, u, v, s, d);
    if (island < 0) cout << -1 << '\n';
    else cout << island << ' ' << count << '\n';
    return 0;
}
