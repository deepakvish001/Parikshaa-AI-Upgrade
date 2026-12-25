#include <bits/stdc++.h>
using namespace std;

struct Museum {
    vector<int> parent, depth, head, tin;
    int lca(int a, int b) const {
        while (head[a] != head[b]) {
            if (depth[head[a]] < depth[head[b]]) b = parent[head[b]];
            else a = parent[head[a]];
        }
        return depth[a] < depth[b] ? a : b;
    }
};
// parent[i] is p_i for i = 2..n; groups holds the halls of each shift. Return {total, halls} per shift.
vector<pair<long long, int>> meetingHalls(int n, const vector<int>& parent, const vector<vector<int>>& groups) {
    Museum mu{parent, vector<int>(n + 1, 0), vector<int>(n + 1, 1), vector<int>(n + 1, 0)};
    vector<int> sz(n + 1, 1), heavy(n + 1, 0), nextFree(n + 1, 1), below(n + 1, 0);
    for (int i = n; i >= 2; i--) {
        int p = parent[i];
        sz[p] += sz[i];
        if (!heavy[p] || sz[i] > sz[heavy[p]]) heavy[p] = i;
    }
    for (int i = 2; i <= n; i++) {
        int p = parent[i];
        mu.depth[i] = mu.depth[p] + 1;
        mu.head[i] = heavy[p] == i ? mu.head[p] : i;
        mu.tin[i] = nextFree[p];
        nextFree[p] += sz[i];
        nextFree[i] = mu.tin[i] + 1;
    }
    auto byTin = [&](int a, int b) { return mu.tin[a] < mu.tin[b]; };
    vector<pair<long long, int>> answers;
    for (const auto& halls : groups) {
        int k = halls.size();
        vector<int> keep = halls;
        sort(keep.begin(), keep.end(), byTin);
        for (int h : keep) below[h] = 1;
        for (int i = 0; i + 1 < k; i++) keep.push_back(mu.lca(keep[i], keep[i + 1]));
        sort(keep.begin(), keep.end(), byTin);
        keep.erase(unique(keep.begin(), keep.end()), keep.end());
        long long total = 0;
        int same = 1;
        for (int i = (int)keep.size() - 1; i > 0; i--) {
            int v = keep[i];
            int up = mu.lca(keep[i - 1], v);
            int s = below[v];
            below[up] += s;
            int length = mu.depth[v] - mu.depth[up];
            total += (long long)length * min(s, k - s);  // viz: edge
            if (2 * s == k) same = max(same, length + 1);
        }
        for (int v : keep) below[v] = 0;
        answers.push_back({total, same});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<vector<int>> groups(q);
    for (auto& g : groups) {
        int k;
        cin >> k;
        g.resize(k);
        for (int& h : g) cin >> h;
    }
    for (auto& [total, same] : meetingHalls(n, parent, groups)) cout << total << ' ' << same << '\n';
    return 0;
}
