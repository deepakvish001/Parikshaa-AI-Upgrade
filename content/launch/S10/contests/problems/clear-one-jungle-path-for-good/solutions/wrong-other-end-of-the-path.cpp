#include <bits/stdc++.h>
using namespace std;

// paths holds {u, v, w}, path 1 first. Return {smallest sum, path number}.
pair<long long, int> bestClearing(int n, const vector<array<int, 3>>& paths) {
    int nodes = 2 * n;
    vector<int> group(n + 1), top(n + 1), up(nodes, 0), sz(nodes, 0), thick(nodes, 0), heavy(nodes, 0), head(nodes, 0), order(n - 1);
    for (int x = 1; x <= n; x++) group[x] = top[x] = x, sz[x] = 1;
    for (int i = 0; i < n - 1; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) { return paths[a][2] < paths[b][2]; });
    auto root = [&](int x) {
        while (group[x] != x) x = group[x] = group[group[x]];
        return x;
    };
    struct Join {
        int path, small, y, big, x;
    };
    vector<Join> joins;
    int node = n;
    long long original = 0;
    for (int i : order) {
        int u = paths[i][0], v = paths[i][1], w = paths[i][2];
        int a = root(u), b = root(v), left = top[a], right = top[b];
        node++;
        up[left] = up[right] = node;
        sz[node] = sz[left] + sz[right];
        thick[node] = w;
        original += (long long)w * sz[left] * sz[right];
        group[a] = b;
        top[b] = node;
        if (sz[left] <= sz[right]) joins.push_back({i, left, u, right, v});
        else joins.push_back({i, right, v, left, u});
    }
    for (int x = 1; x < node; x++)
        if (!heavy[up[x]] || sz[x] > sz[heavy[up[x]]]) heavy[up[x]] = x;
    vector<long long> prefix(nodes, 0);
    vector<vector<int>> chains(nodes);
    for (int x = node; x >= 1; x--) {
        int p = up[x];
        head[x] = p && heavy[p] == x ? head[p] : x;
        chains[head[x]].push_back(x);
        if (p) prefix[x] = prefix[p] + (long long)thick[p] * (sz[p] - sz[x]);
    }
    long long saved = -1;
    int chosen = 0;
    for (auto& join : joins) {
        int i = join.path, small = join.small, big = join.big;
        long long gain = (long long)paths[i][2] * sz[small] * sz[big], below = 0;
        int at = join.y, count = 1, z = 0;
        while (true) {
            int t = join.x;
            while (up[t] && up[t] <= big) t = up[t];
            while (t > n) {
                int child = 0;
                for (int c = 1; c < t; c++)
                    if (up[c] == t) { child = c; break; }
                t = child;
            }
            while (true) {
                int h = head[t];
                if (h <= big && thick[h] <= z) {
                    int p = up[h];
                    if (p && p <= big && thick[p] <= z) {
                        t = p;
                        continue;
                    }
                    t = h;
                } else {
                    int lo = 0, hi = chains[h].size() - 1;
                    while (lo < hi) {
                        int mid = (lo + hi) / 2, c = chains[h][mid];
                        if (c <= big && thick[c] <= z) hi = mid;
                        else lo = mid + 1;
                    }
                    t = chains[h][lo];
                }
                break;
            }
            below += count * ((long long)sz[t] * z + prefix[t] - prefix[big]);
            if (at == small) break;
            int p = up[at];
            count = sz[p] - sz[at];
            z = thick[p];
            at = p;
        }
        gain -= below;  // viz: best
        if (gain > saved || (gain == saved && i < chosen)) {
            saved = gain, chosen = i;
        }
    }
    return {original - saved, chosen + 1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> paths(n - 1);
    for (auto& p : paths) cin >> p[0] >> p[1] >> p[2];
    auto [sum, path] = bestClearing(n, paths);
    cout << sum << ' ' << path << '\n';
    return 0;
}
