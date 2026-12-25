#include <bits/stdc++.h>
using namespace std;

struct Block {
    long long add = 0, low = 0, high = 0, lost = 0, edge = 0;
};

static long long within(long long v, long long lo, long long hi) { return v < lo ? lo : v > hi ? hi : v; }

static Block leafBlock(long long people, long long stock) {
    return {people - stock, 0, people, std::max(0LL, people - stock), std::max(0LL, stock - people)};
}

static Block joinBlocks(const Block& a, const Block& b) {
    long long mid = within(a.add, a.low, a.high);
    long long start = std::min(mid, b.edge), top = std::min(a.high, b.edge);
    return {a.add + b.add, within(a.low + b.add, b.low, b.high), within(a.high + b.add, b.low, b.high),
            a.lost + b.lost - start, a.edge + top - start};
}
// changes[i] = {s, x, y}: size s now has x actors and y costumes. Return one number per change.
vector<long long> leftUndressed(int n, const vector<long long>& p, const vector<long long>& c, const vector<array<long long, 3>>& changes) {
    int half = 1;
    while (half < n) half *= 2;
    vector<Block> tree(2 * half);
    for (int i = 0; i < n; i++) tree[half + i] = leafBlock(p[i], c[i]);
    for (int i = half - 1; i > 0; i--) tree[i] = joinBlocks(tree[2 * i], tree[2 * i + 1]);
    vector<long long> answers;
    for (auto& change : changes) {
        int i = half + change[0] - 1;
        tree[i] = leafBlock(change[1], change[2]);
        for (i /= 2; i > 0; i /= 2) {
            tree[i] = joinBlocks(tree[2 * i], tree[2 * i + 1]);  // viz: join
        }
        answers.push_back((int)tree[1].lost);  // viz: root
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> p(n), c(n);
    for (auto& v : p) cin >> v;
    for (auto& v : c) cin >> v;
    vector<array<long long, 3>> changes(q);
    for (auto& change : changes) cin >> change[0] >> change[1] >> change[2];
    for (long long v : leftUndressed(n, p, c, changes)) cout << v << '\n';
    return 0;
}
