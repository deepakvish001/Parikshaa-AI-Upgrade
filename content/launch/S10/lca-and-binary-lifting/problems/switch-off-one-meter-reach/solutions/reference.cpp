#include <bits/stdc++.h>
using namespace std;

struct Pair { int d, a, b; };

struct Grid {
    vector<int> depth, place, nodeAt;
    vector<vector<int>> low;

    int distance(int a, int b) const {
        if (a == b) return 0;
        int x = place[a], y = place[b];
        if (x > y) swap(x, y);
        int k = __lg(y - x);
        int top = nodeAt[min(low[k][x + 1], low[k][y - (1 << k) + 1])];
        return depth[a] + depth[b] - 2 * depth[top];
    }

    Pair join(const Pair& one, const Pair& two) const {
        Pair best = one.d >= two.d ? one : two;
        for (int a : {one.a, one.b})
            for (int b : {two.a, two.b}) {
                int d = distance(a, b);
                if (d > best.d) best = {d, a, b};
            }
        return best;
    }
};

// tests holds {l, r}. Return the smallest spread of each test.
vector<int> reachAfterOneOff(int n, const vector<int>& parent, const vector<pair<int, int>>& tests) {
    Grid g;
    g.depth.assign(n + 1, 0);
    g.place.assign(n + 1, 0);
    g.nodeAt.assign(n, 1);
    vector<int> size(n + 1, 1), room(n + 1, 1);
    g.low.assign(1, vector<int>(n, 0));
    for (int i = 2; i <= n; i++) g.depth[i] = g.depth[parent[i]] + 1;
    for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
    for (int i = 2; i <= n; i++) {
        int p = parent[i];
        g.place[i] = room[p];
        room[p] += size[i];
        room[i] = g.place[i] + 1;
        g.nodeAt[g.place[i]] = i;
        g.low[0][g.place[i]] = g.place[p];
    }
    for (int k = 1; (1 << k) <= n; k++) {
        g.low.emplace_back(n - (1 << k) + 1);
        for (int i = 0; i + (1 << k) <= n; i++) g.low[k][i] = min(g.low[k - 1][i], g.low[k - 1][i + (1 << (k - 1))]);
    }
    vector<vector<Pair>> table(1);
    for (int i = 1; i <= n; i++) table[0].push_back({0, i, i});
    for (int k = 1; (1 << k) <= n; k++) {
        table.emplace_back(n - (1 << k) + 1);
        for (int i = 0; i + (1 << k) <= n; i++) table[k][i] = g.join(table[k - 1][i], table[k - 1][i + (1 << (k - 1))]);
    }
    auto block = [&](int l, int r) {
        int k = __lg(r - l + 1);
        return g.join(table[k][l - 1], table[k][r - (1 << k)]);
    };
    auto without = [&](int l, int r, int off) {
        if (off == l) return block(off + 1, r).d;
        if (off == r) return block(l, off - 1).d;
        return g.join(block(l, off - 1), block(off + 1, r)).d;
    };
    vector<int> answers;
    for (auto [l, r] : tests) {
        Pair whole = block(l, r);
        answers.push_back(min(without(l, r, whole.a), without(l, r, whole.b)));  // viz: test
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
    vector<pair<int, int>> tests(q);
    for (auto& [l, r] : tests) cin >> l >> r;
    for (int answer : reachAfterOneOff(n, parent, tests)) cout << answer << '\n';
    return 0;
}
