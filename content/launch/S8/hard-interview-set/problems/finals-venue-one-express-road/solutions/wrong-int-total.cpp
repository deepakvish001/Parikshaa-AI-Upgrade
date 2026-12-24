#include <bits/stdc++.h>
using namespace std;

long long leastTravel(int n, const vector<int>& teams, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> g(n + 1);
    for (auto& r : roads) {
        g[r[0]].push_back({r[1], r[2]});
        g[r[1]].push_back({r[0], r[2]});
    }
    vector<int> parent(n + 1, 0), up(n + 1, 0), order{1};
    for (size_t i = 0; i < order.size(); i++) {
        int x = order[i];
        for (auto [y, t] : g[x])
            if (y != parent[x]) {
                parent[y] = x;
                up[y] = t;
                order.push_back(y);
            }
    }
    vector<long long> side(n + 1, 0);
    long long every = 0;
    int total = 0, largest = 0;
    for (int i = 0; i < n; i++) {
        side[i + 1] = teams[i];
        every += teams[i];
    }
    for (int i = n - 1; i > 0; i--) {
        int x = order[i];
        int cost = up[x] * min(side[x], every - side[x]);
        total += cost;
        largest = max(largest, (int)cost);
        side[parent[x]] += side[x];  // viz: road
    }
    return total - largest;
}

int main() {
    int n;
    cin >> n;
    vector<int> teams(n);
    for (int& x : teams) cin >> x;
    vector<array<int, 3>> roads(n - 1);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    cout << leastTravel(n, teams, roads) << '\n';
    return 0;
}
