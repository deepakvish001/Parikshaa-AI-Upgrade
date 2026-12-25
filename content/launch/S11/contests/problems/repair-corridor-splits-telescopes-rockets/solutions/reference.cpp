#include <bits/stdc++.h>
using namespace std;

// halls[i-1] is 'T', 'R' or '.'; edges holds (u, v), 1-based. Return {damage, count}.
pair<long long, int> worstCorridor(int n, const string& halls, const vector<pair<int, int>>& edges) {
    int m = edges.size();
    vector<vector<pair<int, int>>> near(n + 1);
    for (int i = 0; i < m; i++) {
        near[edges[i].first].push_back({edges[i].second, i});
        near[edges[i].second].push_back({edges[i].first, i});
    }
    vector<int> tel(n + 1, 0), roc(n + 1, 0), tin(n + 1, 0), low(n + 1, 0), at(n + 1, 0), came(n + 1, -1);
    long long T = 0, R = 0, best = 0;
    for (int i = 1; i <= n; i++) {
        tel[i] = halls[i - 1] == 'T';
        roc[i] = halls[i - 1] == 'R';
        T += tel[i];
        R += roc[i];
    }
    int clockNow = 1, hurt = 0;
    tin[1] = low[1] = 1;
    vector<int> path = {1};
    while (!path.empty()) {
        int x = path.back();
        if (at[x] < (int)near[x].size()) {
            auto [y, i] = near[x][at[x]++];
            if (i == came[x]) continue;
            if (tin[y]) {
                low[x] = min(low[x], tin[y]);
            } else {
                tin[y] = low[y] = ++clockNow;
                came[y] = i;
                path.push_back(y);
            }
        } else {
            path.pop_back();
            if (path.empty()) break;
            int p = path.back();
            low[p] = min(low[p], low[x]);
            tel[p] += tel[x];
            roc[p] += roc[x];
            long long damage = low[x] > tin[p] ? tel[x] * (R - roc[x]) + roc[x] * (T - tel[x]) : 0;  // viz: back
            if (damage > best) {
                best = damage;
                hurt = 1;
            } else if (damage == best && damage > 0) {
                hurt++;
            }
        }
    }
    return {best, best > 0 ? hurt : m};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string halls;
    cin >> n >> m >> halls;
    vector<pair<int, int>> edges(m);
    for (auto& e : edges) cin >> e.first >> e.second;
    auto [damage, howMany] = worstCorridor(n, halls, edges);
    cout << damage << ' ' << howMany << '\n';
    return 0;
}
