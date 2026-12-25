#include <bits/stdc++.h>
using namespace std;

// routes holds {u, v}. Return a string of 'R' and 'W', one letter for each route.
string paintFlags(int n, const vector<pair<int, int>>& routes) {
    int m = routes.size(), total = m;
    vector<vector<pair<int, int>>> near(n + 1);
    for (int e = 0; e < m; e++) {
        auto [u, v] = routes[e];
        near[u].push_back({v, e});
        near[v].push_back({u, e});
    }
    vector<int> degree(n + 1, 0), order(1, 0);
    for (int v = 1; v <= n; v++) {
        degree[v] = near[v].size();
        if (degree[v] % 2) {
            near[0].push_back({v, total});
            near[v].push_back({0, total});
            total++;
        }
    }
    for (int v = 1; v <= n; v++)
        if (degree[v] >= 6) order.push_back(v);
    for (int v = 1; v <= n; v++) order.push_back(v);
    vector<char> used(total, 0);
    vector<size_t> spot(n + 1, 0);
    string colour(m, 'R');
    for (int start : order) {
        vector<pair<int, int>> stack{{start, -1}};
        vector<int> tour;
        while (!stack.empty()) {
            int v = stack.back().first;
            while (spot[v] < near[v].size() && used[near[v][spot[v]].second]) spot[v]++;
            if (spot[v] < near[v].size()) {
                auto [to, e] = near[v][spot[v]];
                used[e] = 1;
                stack.push_back({to, e});
            } else {
                int e = stack.back().second;
                stack.pop_back();
                if (e >= 0) tour.push_back(e);
            }
        }
        for (size_t i = 0; i < tour.size(); i++)
            if (tour[i] < m) colour[tour[i]] = "RW"[i % 2];  // viz: paint
    }
    return colour;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> routes(m);
    for (auto& r : routes) cin >> r.first >> r.second;
    cout << paintFlags(n, routes) << '\n';
    return 0;
}
