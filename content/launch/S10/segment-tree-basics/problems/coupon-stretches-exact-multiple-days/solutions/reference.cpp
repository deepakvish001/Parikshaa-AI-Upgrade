#include <bits/stdc++.h>
using namespace std;

struct Block {
    long long exact = 0;
    int total = 0;
    array<int, 20> pre{}, suf{};
};

static Block leafBlock(int x, int m) {
    Block b;
    b.total = x % m;
    b.exact = b.total == 0;
    b.pre[b.total] = b.suf[b.total] = 1;
    return b;
}

static Block join(const Block& f, const Block& g, int m) {
    Block c;
    c.total = (f.total + g.total) % m;
    c.exact = f.exact + g.exact;
    for (int r = 0; r < m; r++) {
        c.exact += (long long)f.suf[r] * g.pre[(m - r) % m];
        c.pre[r] = f.pre[r] + g.pre[(r - f.total + m) % m];
        c.suf[r] = g.suf[r] + f.suf[(r - g.total + m) % m];
    }
    return c;
}
// events: {type, a, b}. Return the answers of type 2.
vector<long long> couponStretches(int m, const vector<int>& units, const vector<array<int, 3>>& events) {
    int n = units.size(), size = 1;
    while (size < n) size *= 2;
    vector<Block> tree(2 * size);
    for (int i = 0; i < n; i++) tree[size + i] = leafBlock(units[i], m);
    for (int v = size - 1; v > 0; v--) tree[v] = join(tree[2 * v], tree[2 * v + 1], m);
    vector<long long> answers;
    for (const auto& e : events) {
        if (e[0] == 1) {
            int v = size + e[1] - 1;
            tree[v] = leafBlock(e[2], m);
            for (v /= 2; v > 0; v /= 2) tree[v] = join(tree[2 * v], tree[2 * v + 1], m);  // viz: pull
            continue;
        }
        vector<int> left, right;
        for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) left.push_back(lo++);
            if (hi & 1) right.push_back(--hi);
        }
        left.insert(left.end(), right.rbegin(), right.rend());
        Block acc;
        for (int v : left) {
            acc = join(acc, tree[v], m);  // viz: join
        }
        answers.push_back(acc.exact);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, m;
    cin >> n >> q >> m;
    vector<int> units(n);
    for (int& v : units) cin >> v;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (long long a : couponStretches(m, units, events)) cout << a << '\n';
    return 0;
}
