#include <bits/stdc++.h>
using namespace std;

static int findRoot(vector<int>& root, int x) {
    while (root[x] != x) x = root[x] = root[root[x]];
    return x;
}
// cables {u, v, w}, asks {a, c}, posts numbered from 1. Return one level or -1 for each ask.
vector<int> firstLevels(const vector<int>& b, vector<array<int, 3>> cables, const vector<pair<int, int>>& asks) {
    int n = b.size();
    vector<int> root(n), parent(n, -1), level(n, 0);
    vector<long long> total(b.begin(), b.end());
    iota(root.begin(), root.end(), 0);
    sort(cables.begin(), cables.end(), [](const array<int, 3>& p, const array<int, 3>& r) { return p[2] < r[2]; });
    for (auto [u, v, w] : cables) {
        int x = findRoot(root, u - 1), y = findRoot(root, v - 1);
        if (x != y) {
            int node = root.size();
            root.push_back(node);
            parent.push_back(-1);
            level.push_back(w);
            total.push_back(total[x] + total[y]);  // viz: merge
            root[x] = root[y] = node;
            parent[x] = parent[y] = node;
        }
    }
    int size = parent.size();
    vector<int> best(size, -1), depth(size, 0), top(size, 0);
    vector<vector<int>> up(16, vector<int>(size));
    for (int node = size - 1; node >= 0; node--) {
        int above = parent[node];
        if (above < 0) {
            top[node] = node;
        } else {
            top[node] = top[above];
            depth[node] = depth[above] + 1;
            best[node] = best[above];
        }
        if (total[node] >= 0 && (above < 0 || level[above] > level[node])) {
            best[node] = level[node];  // viz: lit
        }
        up[0][node] = above < 0 ? node : above;
        for (int j = 1; j < 16; j++) up[j][node] = up[j - 1][up[j - 1][node]];
    }
    vector<int> answers;
    for (auto [a, c] : asks) {
        int x = a - 1, y = c - 1;
        if (top[x] != top[y]) {
            answers.push_back(-1);
            continue;
        }
        if (depth[x] < depth[y]) swap(x, y);
        for (int j = 15; j >= 0; j--)
            if (depth[x] - (1 << j) >= depth[y]) x = up[j][x];
        if (x != y) {
            for (int j = 15; j >= 0; j--)
                if (up[j][x] != up[j][y]) x = up[j][x], y = up[j][y];
            x = parent[x];
        }
        answers.push_back(total[x] >= 0 ? level[x] : -1);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> b(n);
    for (int& x : b) cin >> x;
    vector<array<int, 3>> cables(m);
    for (auto& e : cables) cin >> e[0] >> e[1] >> e[2];
    vector<pair<int, int>> asks(q);
    for (auto& s : asks) cin >> s.first >> s.second;
    for (int answer : firstLevels(b, cables, asks)) cout << answer << '\n';
    return 0;
}
