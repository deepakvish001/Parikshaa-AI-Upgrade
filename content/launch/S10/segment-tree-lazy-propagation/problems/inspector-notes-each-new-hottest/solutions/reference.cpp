#include <bits/stdc++.h>
using namespace std;

struct Tree {
    vector<long long> top, add;
    vector<int> right;
    void shift(int node, long long x) {
        top[node] += x;
        add[node] += x;
    }
    void push(int node) {
        if (add[node]) {
            shift(2 * node, add[node]);
            shift(2 * node + 1, add[node]);
            add[node] = 0;
        }
    }
    int beat(int node, int lo, int hi, long long bar) {
        if (top[node] <= bar) return 0;
        if (lo == hi) return 1;
        push(node);
        int mid = (lo + hi) / 2;
        if (top[2 * node] <= bar) return beat(2 * node + 1, mid + 1, hi, bar);
        return beat(2 * node, lo, mid, bar) + right[node];
    }
    void pull(int node, int mid, int hi) {
        top[node] = std::max(top[2 * node], top[2 * node + 1]);
        right[node] = beat(2 * node + 1, mid + 1, hi, top[2 * node]);
    }
    void build(int node, int lo, int hi, const vector<int>& t) {
        if (lo == hi) { top[node] = t[lo]; return; }
        int mid = (lo + hi) / 2;
        build(2 * node, lo, mid, t);
        build(2 * node + 1, mid + 1, hi, t);
        pull(node, mid, hi);
    }
    void update(int node, int lo, int hi, int l, int r, long long x) {
        if (l <= lo && hi <= r) { shift(node, x); return; }
        push(node);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * node, lo, mid, l, r, x);
        if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, x);
        pull(node, mid, hi);
    }
    void walk(int node, int lo, int hi, int l, int r, long long& hottest, int& noted) {
        if (l <= lo && hi <= r) {
            noted += beat(node, lo, hi, hottest);
            hottest = std::max(hottest, top[node]);
            return;
        }
        push(node);
        int mid = (lo + hi) / 2;
        if (l <= mid) walk(2 * node, lo, mid, l, r, hottest, noted);
        if (r > mid) walk(2 * node + 1, mid + 1, hi, l, r, hottest, noted);
    }
};

// ops holds {kind, l, r, x}, with x equal to 0 for a walk. Return the count of every walk.
vector<int> notedCounts(int n, const vector<int>& temp, const vector<array<int, 4>>& ops) {
    Tree t;
    t.top.assign(4 * n, 0);
    t.add.assign(4 * n, 0);
    t.right.assign(4 * n, 0);
    t.build(1, 0, n - 1, temp);
    vector<int> out;
    for (const auto& op : ops) {
        int kind = op[0], l = op[1] - 1, r = op[2] - 1;
        if (kind == 1) {
            t.update(1, 0, n - 1, l, r, op[3]);  // viz: heat
        } else {
            long long hottest = LLONG_MIN;
            int noted = 0;
            t.walk(1, 0, n - 1, l, r, hottest, noted);
            out.push_back(noted);  // viz: walk
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> temp(n);
    for (int& v : temp) cin >> v;
    vector<array<int, 4>> ops(q);
    for (auto& op : ops) {
        op[3] = 0;
        cin >> op[0] >> op[1] >> op[2];
        if (op[0] == 1) cin >> op[3];
    }
    for (int v : notedCounts(n, temp, ops)) cout << v << '\n';
    return 0;
}
