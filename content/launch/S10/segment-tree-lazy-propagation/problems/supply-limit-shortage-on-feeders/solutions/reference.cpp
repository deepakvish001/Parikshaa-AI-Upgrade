#include <bits/stdc++.h>
using namespace std;

struct Feeders {
    vector<vector<int>> ordered;
    vector<vector<long long>> prefix;
    vector<long long> total;
    vector<int> tag;

    Feeders(int n, const vector<int>& demand) : ordered(4 * n), prefix(4 * n), total(4 * n, 0), tag(4 * n, -1) {
        build(1, 1, n, demand);
    }
    void build(int node, int lo, int hi, const vector<int>& demand) {
        if (lo == hi) {
            ordered[node] = {demand[lo - 1]};
        } else {
            int mid = (lo + hi) / 2;
            build(2 * node, lo, mid, demand);
            build(2 * node + 1, mid + 1, hi, demand);
            merge(ordered[2 * node].begin(), ordered[2 * node].end(), ordered[2 * node + 1].begin(),
                  ordered[2 * node + 1].end(), back_inserter(ordered[node]));
        }
        prefix[node].assign(1, 0);
        for (int value : ordered[node]) prefix[node].push_back(prefix[node].back() + value);
    }
    void apply(int node, int v) {
        int m = ordered[node].size();
        int k = upper_bound(ordered[node].begin(), ordered[node].end(), v) - ordered[node].begin();
        total[node] = prefix[node][m] - prefix[node][k] - 1LL * v * (m - k);
        tag[node] = v;
    }
    void push(int node) {
        if (tag[node] >= 0) {
            apply(2 * node, tag[node]);
            apply(2 * node + 1, tag[node]);
            tag[node] = -1;
        }
    }
    void update(int node, int lo, int hi, int l, int r, int v) {
        if (l <= lo && hi <= r) {
            apply(node, v);
            return;
        }
        push(node);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * node, lo, mid, l, r, v);
        if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, v);
        total[node] = total[2 * node] + total[2 * node + 1];
    }
    long long ask(int node, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) return total[node];
        push(node);
        int mid = (lo + hi) / 2;
        long long got = 0;
        if (l <= mid) got += ask(2 * node, lo, mid, l, r);
        if (r > mid) got += ask(2 * node + 1, mid + 1, hi, l, r);
        return got;
    }
};
// ops[i] is {type, l, r, v}. Return the answers of the type 2 operations.
vector<long long> shortage(int n, const vector<int>& demand, const vector<array<int, 4>>& ops) {
    Feeders tree(n, demand);
    vector<long long> answers;
    for (const auto& op : ops) {
        if (op[0] == 1) tree.update(1, 1, n, op[1], op[2], op[3]);  // viz: cover
        else answers.push_back(tree.ask(1, 1, n, op[1], op[2]));  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> demand(n);
    for (int& x : demand) cin >> x;
    vector<array<int, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
        if (op[0] == 1) cin >> op[3];
    }
    for (long long x : shortage(n, demand, ops)) cout << x << '\n';
    return 0;
}
