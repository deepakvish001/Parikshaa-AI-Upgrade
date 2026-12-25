#include <bits/stdc++.h>
using namespace std;

// Each query is {a, b, t, c, d, u}. Return {w, x, y} for each, with w = -1 if the bags never meet.
struct Tree {
    vector<int> depth;
    vector<vector<int>> up;

    Tree(int n, const vector<pair<int, int>>& edges) : depth(n + 1, 0) {
        vector<vector<int>> near(n + 1);
        for (auto [x, y] : edges) {
            near[x].push_back(y);
            near[y].push_back(x);
        }
        up.assign(16, vector<int>(n + 1, 1));
        vector<int> order = {1};
        for (size_t at = 0; at < order.size(); at++) {
            int v = order[at];
            for (int w : near[v])
                if (w != up[0][v]) {
                    up[0][w] = v;
                    depth[w] = depth[v] + 1;
                    order.push_back(w);
                }
        }
        for (int j = 1; j < 16; j++)
            for (int v = 1; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
    }

    int rise(int v, int k) const {
        for (int j = 0; k; j++, k >>= 1)
            if (k & 1) v = up[j][v];
        return v;
    }

    int lca(int x, int y) const {
        if (depth[x] < depth[y]) swap(x, y);
        x = rise(x, depth[x] - depth[y]);
        if (x == y) return x;
        for (int j = 15; j >= 0; j--)
            if (up[j][x] != up[j][y]) {
                x = up[j][x];
                y = up[j][y];
            }
        return up[0][x];
    }

    int dist(int x, int y) const { return depth[x] + depth[y] - 2 * depth[lca(x, y)]; }

    int step(int x, int y, int k) const {
        int top = lca(x, y);
        if (k <= depth[x] - depth[top]) return rise(x, k);
        return rise(y, depth[x] + depth[y] - 2 * depth[top] - k);
    }

    int deeper(int x, int y) const { return depth[x] >= depth[y] ? x : y; }
};
vector<array<int, 3>> firstMeetings(int n, const vector<pair<int, int>>& edges, const vector<array<int, 6>>& queries) {
    Tree tree(n, edges);
    vector<array<int, 3>> answers;
    for (const auto& [a, b, t, c, d, u] : queries) {
        int ab = tree.lca(a, b);
        int p = tree.deeper(ab, tree.deeper(tree.lca(a, c), tree.lca(b, c)));
        int q = tree.deeper(ab, tree.deeper(tree.lca(a, d), tree.lca(b, d)));
        if (p == q && tree.dist(c, p) + tree.dist(p, d) != tree.dist(c, d)) {
            answers.push_back({-1, 0, 0});
            continue;
        }
        if (tree.dist(a, p) > tree.dist(a, q)) swap(p, q);
        int length = tree.dist(p, q);
        int first = t + tree.dist(a, p);
        int second = u + tree.dist(c, p);  // viz: enter
        if (tree.dist(c, p) <= tree.dist(c, q)) {
            if (first == second) answers.push_back({2 * first, p, p});  // viz: same
            else answers.push_back({-1, 0, 0});
            continue;
        }
        int off = second - first;
        off = std::max(0, std::min(off, 2 * length));
if (false) {
            answers.push_back({-1, 0, 0});
            continue;
        }
        int x = tree.step(p, q, off / 2), y = tree.step(p, q, (off + 1) / 2);
        answers.push_back({first + second, std::min(x, y), std::max(x, y)});  // viz: cross
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> edges(n - 1);
    for (auto& [x, y] : edges) cin >> x >> y;
    vector<array<int, 6>> queries(q);
    for (auto& query : queries)
        for (int& value : query) cin >> value;
    for (const auto& [w, x, y] : firstMeetings(n, edges, queries)) {
        if (w < 0) cout << -1 << '\n';
        else cout << w << ' ' << x << ' ' << y << '\n';
    }
    return 0;
}
