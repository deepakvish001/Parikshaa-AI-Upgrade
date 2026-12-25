#include <bits/stdc++.h>
using namespace std;

// ops[k] is {1, i, v, 0} or {2, l, r, g}. Return the answers of the type 2 operations.
struct Block {
    long long add, low, high;
};

static Block join(const Block& a, const Block& b) {
    long long low = std::min(b.high, std::max(b.low, a.low + b.add));
    long long high = std::min(b.high, std::max(b.low, a.high + b.add));
    return {a.add + b.add, low, high};
}
vector<long long> smallestStarts(int n, long long H, const vector<long long>& d, const vector<array<long long, 4>>& ops) {
    int size = 1;
    while (size < n) size *= 2;
    vector<Block> tree(2 * size, Block{0, 0, H});
    for (int i = 0; i < n; i++) tree[size + i].add = d[i];
    for (int k = size - 1; k > 0; k--) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
    vector<long long> answers;
    for (const auto& op : ops) {
        if (op[0] == 1) {
            int k = size + op[1] - 1;
            tree[k].add = op[2];
            for (k /= 2; k; k /= 2) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
            continue;
        }
        long long g = op[3];
        Block left{0, 0, H}, right{0, 0, H};
        for (int lo = op[1] - 1 + size, hi = op[2] + size; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) left = join(left, tree[lo++]);  // viz: takel
            if (hi & 1) right = join(tree[--hi], right);  // viz: taker
        }
        Block whole = join(left, right);
        if (g > whole.high) answers.push_back(-1);
        else if (g <= whole.low) answers.push_back(0);
        else answers.push_back(std::max(0LL, g - whole.add));  // viz: ans
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long H;
    cin >> n >> q >> H;
    vector<long long> d(n);
    for (auto& x : d) cin >> x;
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
        if (op[0] == 2) cin >> op[3];
    }
    for (long long answer : smallestStarts(n, H, d, ops)) cout << answer << '\n';
    return 0;
}
