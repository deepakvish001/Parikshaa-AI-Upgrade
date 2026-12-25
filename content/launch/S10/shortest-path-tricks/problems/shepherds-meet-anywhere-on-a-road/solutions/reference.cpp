#include <bits/stdc++.h>
using namespace std;

// roads holds {u, v, len}, shepherds holds {s, r}. Return twice the minute, or -1.
long long earliestMeeting(int n, const vector<array<int, 3>>& roads, const vector<array<int, 2>>& shepherds) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (auto& r : roads) {
        adj[r[0]].push_back({r[1], r[2]});
        adj[r[1]].push_back({r[0], r[2]});
    }
    const long long none = LLONG_MAX / 4;
    int k = shepherds.size();
    vector<vector<long long>> at(n + 1, vector<long long>(k, none));
    for (int i = 0; i < k; i++) {
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
        at[shepherds[i][0]][i] = shepherds[i][1];
        heap.push({shepherds[i][1], shepherds[i][0]});
        while (!heap.empty()) {
            auto [d, u] = heap.top();
            heap.pop();
            if (d != at[u][i]) continue;
            for (auto& [v, len] : adj[u])
                if (d + len < at[v][i]) {
                    at[v][i] = d + len;
                    heap.push({d + len, v});
                }
        }
    }
    long long best = none;
    for (int v = 1; v <= n; v++) {
        long long worst = *max_element(at[v].begin(), at[v].end());
        if (worst < none) best = min(best, 2 * worst);
    }
    vector<pair<long long, long long>> pairs(k);
    for (auto& r : roads) {
        for (int i = 0; i < k; i++) pairs[i] = {at[r[0]][i], at[r[1]][i]};
        sort(pairs.rbegin(), pairs.rend());
        if (pairs[0].first >= none) continue;
        long long behind = pairs[0].second;  // viz: road
        for (int i = 1; i < k; i++)
            if (pairs[i].second > behind) {
                best = min(best, pairs[i].first + behind + r[2]);
                behind = pairs[i].second;
            }
    }
    return best == none ? -1 : best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    vector<array<int, 2>> shepherds(k);
    for (auto& s : shepherds) cin >> s[0] >> s[1];
    cout << earliestMeeting(n, roads, shepherds) << '\n';
    return 0;
}
