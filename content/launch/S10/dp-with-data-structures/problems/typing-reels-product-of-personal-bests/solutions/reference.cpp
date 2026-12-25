#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
struct Tree {
    int size = 1;
    vector<long long> total, lazy;
    Tree(int leaves) {
        while (size < leaves) size *= 2;
        total.assign(2 * size, 0);
        lazy.assign(2 * size, 1);
    }
    void apply(int node, long long factor) {
        total[node] = total[node] * factor % MOD;
        lazy[node] = lazy[node] * factor % MOD;
    }
};
// s is 0-based. Return the sum of points modulo MOD.
int totalPoints(int n, const vector<int>& s) {
    vector<int> speeds(s);
    sort(speeds.begin(), speeds.end());
    speeds.erase(unique(speeds.begin(), speeds.end()), speeds.end());
    Tree tree(speeds.size());
    int depth = 0;
    while ((1 << depth) < tree.size) depth++;
    for (int speed : s) {
        int leaf = tree.size + (lower_bound(speeds.begin(), speeds.end(), speed) - speeds.begin());
        long long below = 0;
        for (int level = depth - 1; level >= 0; level--) {
            int node = leaf >> (level + 1);
            if (tree.lazy[node] != 1) {
                tree.apply(2 * node, tree.lazy[node]);
                tree.apply(2 * node + 1, tree.lazy[node]);
                tree.lazy[node] = 1;
            }
            if (leaf >> level & 1) below += tree.total[2 * node];
            else tree.apply(2 * node + 1, 2);
        }
        tree.total[leaf] = (2 * tree.total[leaf] + speed * ((1 + below) % MOD)) % MOD;  // viz: add
        for (int node = leaf >> 1; node; node >>= 1)
            tree.total[node] = (tree.total[2 * node] + tree.total[2 * node + 1]) % MOD;
    }
    return tree.total[1];  // viz: end
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (int& t : s) cin >> t;
    cout << totalPoints(n, s) << '\n';
    return 0;
}
