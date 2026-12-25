#include <bits/stdc++.h>
using namespace std;

struct Tag {
    long long k = 1, a = 0, b = 0, m = 1, s = 0;
};

struct Tree {
    vector<long long> base, load;
    vector<Tag> tag;
    vector<char> waiting;
    void apply(int node, int size, const Tag& t) {
        base[node] = t.k * base[node] + t.a * load[node] + t.b * size;
        load[node] = t.m * load[node] + t.s * size;
        if (!waiting[node]) {
            tag[node] = t;
            waiting[node] = 1;
            return;
        }
        Tag o = tag[node];
        tag[node] = {t.k * o.k, t.k * o.a + t.a * o.m, t.k * o.b + t.a * o.s + t.b, t.m * o.m, t.m * o.s + t.s};
    }
    void push(int node, int lo, int mid, int hi) {
        if (!waiting[node]) return;
        apply(2 * node, mid - lo + 1, tag[node]);
        apply(2 * node + 1, hi - mid, tag[node]);
        waiting[node] = 0;
    }
    void pull(int node) {
        base[node] = base[2 * node] + base[2 * node + 1];
        load[node] = load[2 * node] + load[2 * node + 1];
    }
    void build(int node, int lo, int hi, const vector<int>& p) {
        if (lo == hi) { load[node] = p[lo]; return; }
        int mid = (lo + hi) / 2;
        build(2 * node, lo, mid, p);
        build(2 * node + 1, mid + 1, hi, p);
        pull(node);
    }
    void update(int node, int lo, int hi, int l, int r, const Tag& t) {
        if (l <= lo && hi <= r) { apply(node, hi - lo + 1, t); return; }
        int mid = (lo + hi) / 2;
        push(node, lo, mid, hi);
        if (l <= mid) update(2 * node, lo, mid, l, r, t);
        if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, t);
        pull(node);
    }
    long long query(int node, int lo, int hi, int l, int r, long long paid) {
        if (l <= lo && hi <= r) return base[node] + load[node] * paid;
        int mid = (lo + hi) / 2;
        push(node, lo, mid, hi);
        long long res = 0;
        if (l <= mid) res = query(2 * node, lo, mid, l, r, paid);
        if (r > mid) res += query(2 * node + 1, mid + 1, hi, l, r, paid);
        return res;
    }
};

// ops holds {kind, x, y, z}: the numbers of the event after its kind, then zeros. Return the amounts of type 4.
vector<long long> dueBills(int n, const vector<int>& power, const vector<array<int, 4>>& ops) {
    Tree tree;
    tree.base.assign(4 * n, 0);
    tree.load.assign(4 * n, 0);
    tree.tag.assign(4 * n, Tag());
    tree.waiting.assign(4 * n, 0);
    tree.build(1, 0, n - 1, power);
    long long tariff = 1, paid = 0;
    vector<long long> out;
    for (const auto& op : ops) {
        if (op[0] == 1) {
            long long v = op[3];
            tree.update(1, 0, n - 1, op[1] - 1, op[2] - 1, {1, paid, -v * paid, 0, v});
        } else if (op[0] == 2) {
            paid = tariff ? paid / tariff * op[1] : 0;
            tariff = op[1];
        } else if (op[0] == 3) {
            paid += tariff * op[1];  // viz: hours
        } else {
            out.push_back(tree.query(1, 0, n - 1, op[1] - 1, op[2] - 1, paid));  // viz: collect
            tree.update(1, 0, n - 1, op[1] - 1, op[2] - 1, {0, -paid, 0, 1, 0});
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> power(n);
    for (int& v : power) cin >> v;
    vector<array<int, 4>> ops(q);
    for (auto& op : ops) {
        op = {0, 0, 0, 0};
        cin >> op[0];
        int size = op[0] == 1 ? 3 : op[0] == 4 ? 2 : 1;
        for (int i = 1; i <= size; i++) cin >> op[i];
    }
    for (long long v : dueBills(n, power, ops)) cout << v << '\n';
    return 0;
}
