#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
struct Node { long long count, total, square, mul; };

void times(Node& v, long long f) {
    v.count = v.count * f % MOD;
    v.total = v.total * f % MOD;
    v.square = v.square * f % MOD;
    v.mul = v.mul * f % MOD;
}

// a[i] is the voice level. Return the sum of r*r over all 2^n choices, mod 1000000007.
long long sumSquaredRecords(int n, const vector<int>& a) {
    vector<int> sorted(a);
    sort(sorted.begin(), sorted.end());
    sorted.erase(unique(sorted.begin(), sorted.end()), sorted.end());
    int levels = 0;
    while ((1 << levels) < (int)sorted.size()) levels++;
    int size = 1 << levels;
    vector<Node> tree(2 * size, {0, 0, 0, 1});
    for (int voice : a) {
        int leaf = lower_bound(sorted.begin(), sorted.end(), voice) - sorted.begin() + size;
        long long c = 1, s = 0, q = 0;
        for (int shift = levels; shift > 0; shift--) {
            int node = leaf >> shift;
            if (tree[node].mul != 1) {
                times(tree[2 * node], tree[node].mul);
                times(tree[2 * node + 1], tree[node].mul);
                tree[node].mul = 1;
            }
            int child = leaf >> (shift - 1);
            if (child & 1) {
                c += tree[child - 1].count;
                s += tree[child - 1].total;
                q += tree[child - 1].square;
            } else {
                times(tree[child + 1], 2);
            }
        }
        Node& x = tree[leaf];
        x.count = (2 * x.count + c) % MOD;
        x.total = (2 * x.total + s + c) % MOD;
        x.square = (2 * x.square + q + 2 * s + c) % MOD;
        for (int node = leaf >> 1; node > 0; node >>= 1) {
            tree[node].count = (tree[2 * node].count + tree[2 * node + 1].count) % MOD;
            tree[node].total = (tree[2 * node].total + tree[2 * node + 1].total) % MOD;
            tree[node].square = (tree[2 * node].square + tree[2 * node + 1].square) % MOD;  // viz: up
        }
    }
    return tree[1].square;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << sumSquaredRecords(n, a) << '\n';
    return 0;
}
