#include <bits/stdc++.h>
using namespace std;

struct Node {
    int len, p0, p1, s0, s1, best;
};

Node join(const Node& a, const Node& b) {
    Node c;
    c.len = a.len + b.len;
    c.p0 = a.p0 == a.len ? a.len + b.p0 : a.p0;
    c.s0 = b.s0 == b.len ? b.len + a.s0 : b.s0;
    c.p1 = a.p0 == a.len ? a.len + b.p1 : (a.p1 == a.len ? a.len + b.p0 : a.p1);
    c.s1 = b.s0 == b.len ? b.len + a.s1 : (b.s1 == b.len ? b.len + a.s0 : b.s1);
    c.best = max({a.best, b.best, a.s1 + b.p0, a.s0 + b.p1});
    return c;
}

vector<int> longestRolls(vector<int> h, int P, const vector<array<int, 3>>& changes) {
    int n = h.size(), size = 1;
    while (size < n) size *= 2;
    auto leaf = [&](int rise) {
        if (rise <= 0) return Node{1, 1, 1, 1, 1, 1};
        if (rise <= P) return Node{1, 0, 1, 0, 1, 1};
        return Node{1, 0, 0, 0, 0, 0};
    };
    vector<int> d(n);
    vector<Node> tree(2 * size, Node{1, 0, 0, 0, 0, 0});
    for (int i = 0; i + 1 < n; i++) {
        d[i] = h[i + 1] - h[i];
        tree[size + i] = leaf(d[i]);
    }
    for (int i = size - 1; i > 0; i--) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
    vector<int> answer;
    for (auto [l, r, x] : changes) {
        int ends[2] = {l - 2, r - 1}, delta[2] = {x, -x};
        for (int k = 0; k < 2; k++) {
            int at = ends[k];
            if (at < 0 || at >= n - 1) continue;
            d[at] += delta[k];
            int node = size + at;
            tree[node] = leaf(d[at]);  // viz: step
            for (node >>= 1; node > 0; node >>= 1) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
        }
        answer.push_back(tree[1].best + 1);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, P;
    cin >> n >> q >> P;
    vector<int> h(n);
    for (int& v : h) cin >> v;
    vector<array<int, 3>> changes(q);
    for (auto& c : changes) cin >> c[0] >> c[1] >> c[2];
    for (int v : longestRolls(h, P, changes)) cout << v << '\n';
    return 0;
}
