#include <bits/stdc++.h>
using namespace std;

struct Block {
    long long shift, floor_, ceil_, empty, full;
};

long long C_;

long long levelAfter(const Block& t, long long x) {
    return std::min(t.ceil_, std::max(t.floor_, x + t.shift));
}

long long spillFrom(const Block& t, long long x) {
    return t.empty + std::max(0LL, x - (C_ - (t.full - t.empty)));
}

Block leaf(long long v) {
    return {v, std::min(C_, std::max(0LL, v)), std::min(C_, std::max(0LL, C_ + v)), std::max(0LL, v - C_), std::max(0LL, v)};
}

Block joinBlocks(const Block& a, const Block& b) {
    return {a.shift + b.shift, levelAfter(b, a.floor_), levelAfter(b, a.ceil_),
            spillFrom(a, 0) + spillFrom(b, levelAfter(a, 0)), spillFrom(a, C_) + spillFrom(b, levelAfter(a, C_))};
}

// op = {1, i, v, 0} or {2, l, r, x}. Return {level, spilled} for each kind 2.
vector<pair<long long, long long>> tankLog(long long C, const vector<long long>& d, const vector<array<int, 4>>& ops) {
    C_ = C;
    int size = 1;
    while (size < (int)d.size()) size *= 2;
    vector<Block> tree(2 * size, leaf(0));
    for (size_t i = 0; i < d.size(); i++) tree[size + i] = leaf(d[i]);
    for (int node = size - 1; node > 0; node--) tree[node] = joinBlocks(tree[2 * node], tree[2 * node + 1]);
    vector<pair<long long, long long>> answers;
    for (const auto& op : ops) {
        if (op[0] == 1) {
            int node = size + op[1] - 1;
            tree[node] = leaf(op[2]);
            for (node /= 2; node > 0; node /= 2) tree[node] = joinBlocks(tree[2 * node], tree[2 * node + 1]);
            continue;
        }
        vector<int> left, right;
        for (int a = size + op[1] - 1, b = size + op[2]; a < b; a /= 2, b /= 2) {
            if (a & 1) left.push_back(a++);
            if (b & 1) right.push_back(--b);
        }
        left.insert(left.end(), right.rbegin(), right.rend());
        long long x = op[3];
        long long total = 0;
        for (int node : left) {
            long long spill = spillFrom(tree[node], x);
            x = levelAfter(tree[node], x);
            total += spill;  // viz: block
        }
        answers.push_back({x, total});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long C;
    cin >> n >> q >> C;
    vector<long long> d(n);
    for (auto& v : d) cin >> v;
    vector<array<int, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
        if (op[0] == 2) cin >> op[3];
    }
    for (auto& [level, spilled] : tankLog(C, d, ops)) cout << level << ' ' << spilled << '\n';
    return 0;
}
