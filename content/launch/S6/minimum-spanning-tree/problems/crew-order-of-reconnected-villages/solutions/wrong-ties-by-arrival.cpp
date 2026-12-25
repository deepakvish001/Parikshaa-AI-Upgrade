#include <bits/stdc++.h>
using namespace std;

// Each road is {u, v, c}. Return {total cost, villages in the order reached}.
pair<long long, vector<int>> crewOrder(int n, int s, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (auto& r : roads) {
        adj[r[0]].push_back({r[2], r[1]});
        adj[r[1]].push_back({r[2], r[0]});
    }
    vector<bool> reached(n + 1, false);
    priority_queue<array<int, 3>, vector<array<int, 3>>, greater<array<int, 3>>> heap;
    int stamp = 0;
    heap.push({0, stamp++, s});
    vector<int> order;
    long long total = 0;
    while (!heap.empty()) {
        auto [c, when, v] = heap.top();
        heap.pop();
        if (!reached[v]) {  // viz: pop
            reached[v] = true;
            order.push_back(v);
            total += c;
            for (auto& p : adj[v])
                if (!reached[p.second]) heap.push({p.first, stamp++, p.second});
        }
    }
    return {total, order};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s;
    cin >> n >> m >> s;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    auto [total, order] = crewOrder(n, s, roads);
    cout << order.size() << ' ' << total << '\n';
    for (size_t i = 0; i < order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
