#include <bits/stdc++.h>
using namespace std;

struct Tree {
    vector<long long> x, sw, swx, total;
    vector<int> tag;
    void apply(int node, int a, int b, int p) {
        int m = std::min(std::max(p, a - 1), b);
        long long at = x[p];
        total[node] = at * (sw[m] - sw[a - 1]) - (swx[m] - swx[a - 1]) + (swx[b] - swx[m]) - at * (sw[b] - sw[m]);
        tag[node] = p;
    }
    void push(int node, int a, int mid, int b) {
        if (tag[node]) {
            apply(2 * node, a, mid, tag[node]);
            apply(2 * node + 1, mid + 1, b, tag[node]);
            tag[node] = 0;
        }
    }
    void update(int node, int a, int b, int l, int r, int p) {
        if (l <= a && b <= r) { apply(node, a, b, p); return; }
        int mid = (a + b) / 2;
        push(node, a, mid, b);
        if (l <= mid) update(2 * node, a, mid, l, r, p);
        if (r > mid) update(2 * node + 1, mid + 1, b, l, r, p);
        total[node] = total[2 * node] + total[2 * node + 1];
    }
    long long query(int node, int a, int b, int l, int r) {
        if (l <= a && b <= r) return total[node];
        int mid = (a + b) / 2;
        push(node, a, mid, b);
        long long res = 0;
        if (l <= mid) res = query(2 * node, a, mid, l, r);
        if (r > mid) res += query(2 * node + 1, mid + 1, b, l, r);
        return res;
    }
};

// ops holds {1, l, r, p} or {2, l, r, 0}, all 1-based. Return the answers of type 2.
vector<long long> wireCost(int n, const vector<int>& pos, const vector<int>& w, const vector<array<int, 4>>& ops) {
    Tree t;
    t.x.assign(n + 1, 0);
    t.sw.assign(n + 1, 0);
    t.swx.assign(n + 1, 0);
    t.total.assign(4 * n, 0);
    t.tag.assign(4 * n, 0);
    for (int i = 1; i <= n; i++) {
        t.x[i] = pos[i - 1];
        t.sw[i] = t.sw[i - 1] + w[i - 1];
        t.swx[i] = t.swx[i - 1] + (long long)w[i - 1] * pos[i - 1];
    }
    t.apply(1, 1, n, 1);
    vector<long long> out;
    for (const auto& op : ops) {
        int kind = op[0], l = op[1], r = op[2];  // viz: entry
        if (kind == 1) t.update(1, 1, n, l, r, op[3]);
        else out.push_back(t.query(1, 1, n, l, r));
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> pos(n), w(n);
    for (int& v : pos) cin >> v;
    for (int& v : w) cin >> v;
    vector<array<int, 4>> ops(q);
    for (auto& op : ops) {
        op[3] = 0;
        cin >> op[0] >> op[1] >> op[2];
        if (op[0] == 1) cin >> op[3];
    }
    for (long long v : wireCost(n, pos, w, ops)) cout << v << '\n';
    return 0;
}
