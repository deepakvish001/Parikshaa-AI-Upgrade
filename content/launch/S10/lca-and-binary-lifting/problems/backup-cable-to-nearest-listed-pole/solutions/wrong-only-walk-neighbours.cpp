#include <bits/stdc++.h>
using namespace std;

struct Two {
    long long d1 = LLONG_MAX / 4, d2 = LLONG_MAX / 4;
    int s1 = 0, s2 = 0;
    void offer(long long d, int s) {
        if (s == 0) return;
        if (s == s1) {
            d1 = min(d1, d);
        } else if (d < d1) {
            d2 = d1; s2 = s1;
            d1 = d; s1 = s;
        } else if (d < d2) {
            d2 = d; s2 = s;
        }
    }
};

// parent[i], length[i] belong to the line above pole i (i = 2..n). Return one total per list of poles.
vector<long long> backupCable(int n, const vector<int>& parent, const vector<int>& length, const vector<vector<int>>& lists) {
    const int LOG = 16;
    vector<int> size(n + 1, 1), depth(n + 1, 0), order(n + 1, 0), slot(n + 1, 1), where(n + 1, 0);
    vector<long long> dist(n + 1, 0);
    vector<vector<int>> jump(LOG, vector<int>(n + 1, 1));
    for (int v = n; v >= 2; v--) size[parent[v]] += size[v];
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        depth[v] = depth[p] + 1;
        dist[v] = dist[p] + length[v];
        order[v] = slot[p];
        slot[p] += size[v];
        slot[v] = order[v] + 1;
        jump[0][v] = p;
    }
    for (int k = 1; k < LOG; k++)
        for (int v = 1; v <= n; v++) jump[k][v] = jump[k - 1][jump[k - 1][v]];
    auto meet = [&](int x, int y) {
        if (depth[x] < depth[y]) swap(x, y);
        for (int k = 0; k < LOG; k++)
            if ((depth[x] - depth[y]) >> k & 1) x = jump[k][x];
        if (x == y) return x;
        for (int k = LOG - 1; k >= 0; k--) {
            if (jump[k][x] != jump[k][y]) {
                x = jump[k][x];
                y = jump[k][y];
            }
        }
        return jump[0][x];
    };
    auto earlier = [&](int x, int y) { return order[x] < order[y]; };
    vector<char> listed(n + 1, 0);
    vector<long long> totals;
    for (const vector<int>& poles : lists) {
        vector<int> nodes = poles;
        sort(nodes.begin(), nodes.end(), earlier);
        int k = nodes.size();
        for (int i = 0; i + 1 < k; i++) nodes.push_back(meet(nodes[i], nodes[i + 1]));
        sort(nodes.begin(), nodes.end(), earlier);
        nodes.erase(unique(nodes.begin(), nodes.end()), nodes.end());
        int count = nodes.size();
        for (int v : poles) listed[v] = 1;
        vector<int> up(count, 0);
        vector<Two> near(count);
        for (int i = 0; i < count; i++) {
            int v = nodes[i];
            where[v] = i;
            if (listed[v]) near[i].offer(0, v);
            if (i) up[i] = where[meet(nodes[i - 1], v)];
        }
        for (int i = count - 1; i > 0; i--) {
            int p = up[i];
            long long gap = dist[nodes[i]] - dist[nodes[p]];
            near[p].offer(near[i].d1 + gap, near[i].s1);  // viz: climb
            near[p].offer(near[i].d2 + gap, near[i].s2);
        }
        for (int i = 1; i < count; i++) {
            int p = up[i];
            long long gap = dist[nodes[i]] - dist[nodes[p]];
            near[i].offer(near[p].d1 + gap, near[p].s1);
            near[i].offer(near[p].d2 + gap, near[p].s2);
        }
        long long total = 0;
        vector<int> walk = poles;
        sort(walk.begin(), walk.end(), earlier);
        for (int i = 0; i < k; i++) {
            long long best = LLONG_MAX;
            for (int j : {i - 1, i + 1})
                if (j >= 0 && j < k) best = min(best, dist[walk[i]] + dist[walk[j]] - 2 * dist[meet(walk[i], walk[j])]);
            total += best;
        }
        for (int v : poles) {
            listed[v] = 0;
        }
        totals.push_back(total);
    }
    return totals;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> parent(n + 1, 0), length(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> length[i];
    vector<vector<int>> lists(m);
    for (auto& poles : lists) {
        int k;
        cin >> k;
        poles.resize(k);
        for (int& v : poles) cin >> v;
    }
    for (long long total : backupCable(n, parent, length, lists)) cout << total << '\n';
    return 0;
}
