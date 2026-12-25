#include <bits/stdc++.h>
using namespace std;

// routes[j] = {u, v, c, w}. Return the times for islands 2..n.
vector<long long> quickest(int n, const vector<array<int, 4>>& routes) {
    vector<vector<array<int, 3>>> near(n + 1);
    for (auto& [u, v, c, w] : routes) {
        near[u].push_back({v, c, w});
        near[v].push_back({u, c, w});
    }
    vector<long long> best(n + 1, -1);
    vector<int> first(n + 1, -1), used(n + 1, 0);
    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<>> heap;
    heap.push({0, 1, 0});
    while (!heap.empty()) {
        auto [time, x, company] = heap.top();
        heap.pop();
        if (used[x] == 2 || first[x] == company) continue;
        if (used[x] == 0) {
            first[x] = company;
            best[x] = (int)time;  // viz: reach
        }
        used[x] += x > 1 ? 1 : 2;
        for (auto& [y, c, w] : near[x])
            if (c != company && used[y] < 2 && first[y] != c) heap.push({time + w, y, c});
    }
    return vector<long long>(best.begin() + 2, best.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 4>> routes(m);
    for (auto& r : routes) cin >> r[0] >> r[1] >> r[2] >> r[3];
    for (long long t : quickest(n, routes)) cout << t << ' ';
    cout << '\n';
    return 0;
}
