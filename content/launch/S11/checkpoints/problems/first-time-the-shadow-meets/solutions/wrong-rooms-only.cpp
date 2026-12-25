#include <bits/stdc++.h>
using namespace std;

struct Tree {
    vector<int> parent, depth, head;

    Tree(int n, const vector<pair<int, int>>& corridors) : parent(n + 1, 0), depth(n + 1, 0), head(n + 1, 1) {
        vector<vector<int>> near(n + 1);
        for (auto [u, v] : corridors) {
            near[u].push_back(v);
            near[v].push_back(u);
        }
        vector<int> order = {1}, weight(n + 1, 1), heavy(n + 1, 0);
        for (int k = 0; k < (int)order.size(); k++) {
            int x = order[k];
            for (int y : near[x]) {
                if (y == parent[x]) continue;
                parent[y] = x;
                depth[y] = depth[x] + 1;
                order.push_back(y);
            }
        }
        for (int k = n - 1; k > 0; k--) {
            int x = order[k], p = parent[x];
            weight[p] += weight[x];
            if (heavy[p] == 0 || weight[x] > weight[heavy[p]]) heavy[p] = x;
        }
        for (int k = 1; k < n; k++) {
            int x = order[k];
            head[x] = heavy[parent[x]] == x ? head[parent[x]] : x;
        }
    }

    int lca(int u, int v) const {
        while (head[u] != head[v]) {
            if (depth[head[u]] < depth[head[v]]) swap(u, v);
            u = parent[head[u]];
        }
        return depth[u] < depth[v] ? u : v;
    }

    int dist(int u, int v) const { return depth[u] + depth[v] - 2 * depth[lca(u, v)]; }
};

// stories[i] = {s1, a, b, s2, c, d}. Return one number for each story.
vector<long long> firstMeetings(int n, const vector<pair<int, int>>& corridors, const vector<array<int, 6>>& stories) {
    Tree tree(n, corridors);
    vector<long long> out;
    for (auto [s1, a, b, s2, c, d] : stories) {
        int first = tree.dist(a, b), second = tree.dist(c, d);
        vector<int> common;
        for (int x : {tree.lca(a, c), tree.lca(a, d), tree.lca(b, c), tree.lca(b, d)}) {
            if (tree.dist(a, x) + tree.dist(x, b) == first && tree.dist(c, x) + tree.dist(x, d) == second) common.push_back(x);
        }
        long long answer = -1;
        if (!common.empty()) {
            int length = -1, x = 0, y = 0;
            for (int p : common)
                for (int r : common)
                    if (tree.dist(p, r) > length) {
                        length = tree.dist(p, r);
                        x = p;
                        y = r;
                    }
            if (tree.dist(a, x) > tree.dist(a, y)) swap(x, y);
            long long thief = (long long)s1 + tree.dist(a, x);
            if (tree.dist(c, x) <= tree.dist(c, y)) {
                if (thief == (long long)s2 + tree.dist(c, x)) answer = 2 * thief;
            } else {
                long long guard = (long long)s2 + tree.dist(c, y);
                if (llabs(thief - guard) <= length && (thief + guard + length) % 2 == 0) answer = thief + guard + length;
            }
        }
        out.push_back(answer);  // viz: tell
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> corridors(n - 1);
    for (auto& e : corridors) cin >> e.first >> e.second;
    vector<array<int, 6>> stories(q);
    for (auto& s : stories)
        for (int& v : s) cin >> v;
    for (long long v : firstMeetings(n, corridors, stories)) cout << v << '\n';
    return 0;
}
