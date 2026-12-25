#include <bits/stdc++.h>
using namespace std;

struct Tree {
    vector<int> up, jump, depth;

    explicit Tree(int n) : up(n + 1, 0), jump(n + 1, 0), depth(n + 1, 0) {}

    void add(int i, int p) {
        up[i] = p;  // viz: feed
        depth[i] = depth[p] + 1;
        int j = jump[p];
        jump[i] = depth[p] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : p;
    }

    // lowest common ancestor with one long jump a node
    int meet(int a, int b) const {
        if (depth[a] < depth[b]) swap(a, b);
        while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : up[a];
        while (a != b) {
            bool far = jump[a] != jump[b];
            a = far ? jump[a] : up[a];
            b = far ? jump[b] : up[b];
        }
        return a;
    }
};

// Signal i has cables from the points first[i]..last[i]. Return the answers for 1..n.
vector<int> darkSignals(int n, const vector<int>& first, const vector<int>& last) {
    Tree tree(n);
    auto shallow = [&](int a, int b) { return tree.depth[a] <= tree.depth[b] ? a : b; };
    // table[k][j]: the shallowest of meet(i - 1, i) for the 2^k values i that end at j
    vector<vector<int>> table;
    for (int k = 0; (1 << k) <= n; k++) table.push_back(vector<int>(n + 1, 0));
    for (int i = 1; i <= n; i++) {
        int l = first[i], r = first[i] < last[i] ? i - 1 : last[i], p = l;
        if (l < r) {
            int k = 31 - __builtin_clz(r - l);
            p = shallow(table[k][r], table[k][l + (1 << k)]);
        }
        tree.add(i, p);
        table[0][i] = tree.meet(i - 1, i);
        for (int k = 0; (2 << k) <= i; k++) table[k + 1][i] = shallow(table[k][i], table[k][i - (1 << k)]);
    }
    vector<int> below(n + 1, 0);
    for (int i = n; i >= 1; i--) below[tree.up[i]] += below[i] + 1;
    return vector<int>(below.begin() + 1, below.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> first(n + 1, 0), last(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> first[i] >> last[i];
    vector<int> answer = darkSignals(n, first, last);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
