#include <bits/stdc++.h>
using namespace std;

struct Road {
    int u, v;
    long long w, s;
};

// Returns {amount, road number}.
pair<long long, int> bestPlan(int n, const vector<Road>& roads) {
    vector<int> parent(n + 1), size(n + 1, 1), order(roads.size());
    vector<long long> above(n + 1, 0);
    for (int i = 0; i <= n; i++) parent[i] = i;
    for (int i = 0; i < (int)order.size(); i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int x, int y) { return roads[x].w < roads[y].w; });
    long long total = 0;
    int joined = 0;
    for (int i : order) {
        int a = roads[i].u, b = roads[i].v;
        while (parent[a] != a) a = parent[a];
        while (parent[b] != b) b = parent[b];
        if (a == b) continue;
        if (size[a] > size[b]) swap(a, b);
        parent[a] = b;
        above[a] = roads[i].w;
        size[b] += size[a];
        total += roads[i].w;
        joined++;
    }
    if (joined != n - 1) return {-1, 0};
    long long best = total;
    int pick = 0;
    for (int j = 0; j < (int)roads.size(); j++) {
        int u = roads[j].u, v = roads[j].v;
        long long high = 0;
        while (u != v) {
            if (parent[u] == u || (parent[v] != v && above[v] < above[u])) {
                high = max(high, above[v]);
                v = parent[v];
            } else {
                high = max(high, above[u]);
                u = parent[u];
            }
        }
        long long value = total + roads[j].w - high - roads[j].s;  // viz: try
        if (value < best || (value == best && pick > 0)) best = value, pick = j + 1;
    }
    return {best, pick};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Road> roads(m);
    for (auto& r : roads) cin >> r.u >> r.v >> r.w >> r.s;
    auto [amount, pick] = bestPlan(n, roads);
    cout << amount << ' ' << pick << '\n';
    return 0;
}
