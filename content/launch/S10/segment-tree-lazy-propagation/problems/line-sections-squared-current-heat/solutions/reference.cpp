#include <bits/stdc++.h>
using namespace std;

long long base[400005], flow[400005], heat[400005], pending[400005];

void pull(int v) {
    flow[v] = flow[2 * v] + flow[2 * v + 1];
    heat[v] = heat[2 * v] + heat[2 * v + 1];
}
void build(int v, int lo, int hi, const vector<long long>& res, const vector<long long>& cur) {
    if (lo == hi) {
        base[v] = res[lo - 1];
        flow[v] = res[lo - 1] * cur[lo - 1];
        heat[v] = flow[v] * cur[lo - 1];
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, res, cur);
    build(2 * v + 1, mid + 1, hi, res, cur);
    base[v] = base[2 * v] + base[2 * v + 1];
    pull(v);
}
void change(int v, long long x) {
    heat[v] += 2 * x * flow[v] + x * x * base[v];
    flow[v] += x * base[v];
    pending[v] += x;
}
void push(int v) {
    if (pending[v] != 0) {
        change(2 * v, pending[v]);
        change(2 * v + 1, pending[v]);
        pending[v] = 0;
    }
}
void update(int v, int lo, int hi, int l, int r, long long x) {
    if (l <= lo && hi <= r) {
        change(v, x);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) update(2 * v, lo, mid, l, r, x);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, x);
    pull(v);
}
long long ask(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return heat[v];
    push(v);
    int mid = (lo + hi) / 2;
    long long total = 0;
    if (l <= mid) total += ask(2 * v, lo, mid, l, r);
    if (r > mid) total += ask(2 * v + 1, mid + 1, hi, l, r);
    return total;
}

// ops[i] = (t, l, r, x): t = 1 adds x to the current of sections l..r, t = 2 asks for the heat of l..r.
vector<long long> heatLoss(int n, const vector<long long>& res, const vector<long long>& cur, const vector<array<long long, 4>>& ops) {
    build(1, 1, n, res, cur);
    vector<long long> out;
    for (const auto& op : ops) {
        int t = op[0], l = op[1], r = op[2], x = op[3];  // viz: op
        if (t == 1) update(1, 1, n, l, r, x);
        else out.push_back(ask(1, 1, n, l, r));
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> res(n);
    for (auto& v : res) cin >> v;
    vector<long long> cur(n);
    for (auto& v : cur) cin >> v;
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
        if (op[0] == 1) cin >> op[3];
    }
    for (long long v : heatLoss(n, res, cur, ops)) cout << v << '\n';
    return 0;
}
