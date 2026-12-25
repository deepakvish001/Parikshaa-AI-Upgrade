#include <bits/stdc++.h>
using namespace std;

struct Side {
    long long gap, peak, keep;
    int from;
    bool operator<(const Side& o) const { return gap < o.gap; }
};
pair<long long, int> bestLastPart(int n, const vector<int>& w, const vector<int>& g, const vector<pair<int, int>>& edges) {
    vector<vector<int>> near(n + 1);
    for (auto& e : edges) {
        near[e.first].push_back(e.second);
        near[e.second].push_back(e.first);
    }
    vector<int> parent(n + 1, 0), order{1};
    for (int i = 0; i < (int)order.size(); i++) {
        int v = order[i];
        for (int u : near[v])
            if (u != parent[v]) {
                parent[u] = v;
                order.push_back(u);
            }
    }
    vector<vector<Side>> in(n + 1);
    for (int i = n - 1; i > 0; i--) {
        int v = order[i];
        sort(in[v].begin(), in[v].end());
        long long held = 0, top = 0;
        for (auto& s : in[v]) {
            top = max(top, held + s.peak);
            held += s.keep;
        }
        top = max(top, held + w[v - 1]);
        in[parent[v]].push_back({g[v - 1] - top, top, g[v - 1], v});
    }
    long long best = LLONG_MAX;
    int part = 0;
    for (int v : order) {
        vector<Side>& items = in[v];
        sort(items.begin(), items.end());
        int k = items.size();
        vector<long long> before(k + 1, 0), after(k + 1, 0), starts(k);
        long long held = 0;
        for (int i = 0; i < k; i++) {
            starts[i] = held + items[i].peak;
            before[i + 1] = max(before[i], starts[i]);
            held += items[i].keep;
        }
        for (int i = k - 1; i >= 0; i--) after[i] = max(after[i + 1], starts[i]);
        long long whole = max(before[k], held + w[v - 1]);
        if (whole < best || (whole == best && v < part)) {
            best = whole;
            part = v;
        }
        for (int i = 0; i < k; i++) {  // viz: root
            int child = items[i].from;
            if (child == parent[v]) continue;
            long long value = max({before[i], after[i + 1] - items[i].keep, held - items[i].keep + w[v - 1]});
            in[child].push_back({g[v - 1] - value, value, g[v - 1], v});
        }
    }
    return {best, part};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n), g(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> g[i];
    vector<pair<int, int>> edges(n - 1);
    for (auto& e : edges) cin >> e.first >> e.second;
    auto [size, part] = bestLastPart(n, w, g, edges);
    cout << size << ' ' << part << '\n';
    return 0;
}
