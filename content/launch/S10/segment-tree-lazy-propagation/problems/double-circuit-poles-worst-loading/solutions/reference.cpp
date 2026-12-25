#include <bits/stdc++.h>
using namespace std;

struct Tag {
    int s = 0, u = 1;
    long long d = 0, e = 0;
};

struct Node {
    long long m[2], total;
    Tag tag;
    bool waiting = false;
};

struct Tree {
    vector<Node> t;
    void apply(int node, const Tag& g) {
        Node& v = t[node];
        long long old[2] = {v.m[0], v.m[1]};
        long long total = g.s != g.u ? v.total : 2 * old[g.s];
        v.m[0] = old[g.s] + g.d;
        v.m[1] = old[g.u] + g.e;
        v.total = total + g.d + g.e;
        int src[2] = {v.tag.s, v.tag.u};
        long long add[2] = {v.tag.d, v.tag.e};
        if (!v.waiting) {
            src[0] = 0, src[1] = 1;
            add[0] = add[1] = 0;
        }
        v.tag = {src[g.s], src[g.u], add[g.s] + g.d, add[g.u] + g.e};
        v.waiting = true;
    }
    void push(int node) {
        if (!t[node].waiting) return;
        apply(2 * node, t[node].tag);
        apply(2 * node + 1, t[node].tag);
        t[node].waiting = false;
    }
    void pull(int node) {
        t[node].m[0] = std::max(t[2 * node].m[0], t[2 * node + 1].m[0]);
        t[node].m[1] = std::max(t[2 * node].m[1], t[2 * node + 1].m[1]);
        t[node].total = std::max(t[2 * node].total, t[2 * node + 1].total);
    }
    void build(int node, int lo, int hi, const vector<int>& a, const vector<int>& b) {
        if (lo == hi) {
            t[node].m[0] = a[lo];
            t[node].m[1] = b[lo];
            t[node].total = (long long)a[lo] + b[lo];
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * node, lo, mid, a, b);
        build(2 * node + 1, mid + 1, hi, a, b);
        pull(node);
    }
    void update(int node, int lo, int hi, int l, int r, const Tag& g) {
        if (l <= lo && hi <= r) { apply(node, g); return; }
        push(node);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * node, lo, mid, l, r, g);
        if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, g);
        pull(node);
    }
    void query(int node, int lo, int hi, int l, int r, array<long long, 3>& best) {
        if (l <= lo && hi <= r) {
            best[0] = std::max(best[0], t[node].m[0]);
            best[1] = std::max(best[1], t[node].m[1]);
            best[2] = std::max(best[2], t[node].total);
            return;
        }
        push(node);
        int mid = (lo + hi) / 2;
        if (l <= mid) query(2 * node, lo, mid, l, r, best);
        if (r > mid) query(2 * node + 1, mid + 1, hi, l, r, best);
    }
};

// ops holds {kind, c, l, r, x}, with c or x equal to 0 where unused. Return the triples of type 4.
vector<array<long long, 3>> worstLoading(int n, const vector<int>& a, const vector<int>& b, const vector<array<int, 5>>& ops) {
    Tree tree;
    tree.t.resize(4 * n);
    tree.build(1, 0, n - 1, a, b);
    vector<array<long long, 3>> out;
    for (const auto& op : ops) {
        int kind = op[0], c = op[1], l = op[2] - 1, r = op[3] - 1, x = op[4];
        if (kind == 4) {
            array<long long, 3> best = {LLONG_MIN, LLONG_MIN, LLONG_MIN};
            tree.query(1, 0, n - 1, l, r, best);
            out.push_back(best);
            continue;
        }
        Tag g;
        if (kind == 1) (c == 1 ? g.d : g.e) = x;
        else if (kind == 2) g.s = 1, g.u = 0;
        else if (c == 1) g.s = 1;
        else g.u = 0;
        tree.update(1, 0, n - 1, l, r, g);  // viz: act
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), b(n);
    for (int& v : a) cin >> v;
    for (int& v : b) cin >> v;
    vector<array<int, 5>> ops(q);
    for (auto& op : ops) {
        op = {0, 0, 0, 0, 0};
        cin >> op[0];
        if (op[0] == 1 || op[0] == 3) cin >> op[1];
        cin >> op[2] >> op[3];
        if (op[0] == 1) cin >> op[4];
    }
    for (const auto& row : worstLoading(n, a, b, ops)) cout << row[0] << ' ' << row[1] << ' ' << row[2] << '\n';
    return 0;
}
