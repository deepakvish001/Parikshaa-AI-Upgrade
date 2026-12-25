#include <bits/stdc++.h>
using namespace std;

long long total[400005], room[400005], units;
int edge[400005], mark[400005], last;

void pull(int v) {
    room[v] = room[2 * v] + room[2 * v + 1];
    edge[v] = edge[2 * v + 1] != 0 ? edge[2 * v + 1] : edge[2 * v];
}
void build(int v, int lo, int hi, const vector<long long>& cap) {
    if (lo == hi) {
        total[v] = room[v] = cap[lo - 1];
        edge[v] = lo;
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, cap);
    build(2 * v + 1, mid + 1, hi, cap);
    total[v] = total[2 * v] + total[2 * v + 1];
    pull(v);
}
/* m = 1: every battery of the node is full, m = 2: every one is empty */
void put(int v, int hi, int m) {
    mark[v] = m;
    room[v] = m == 1 ? 0 : total[v];
    edge[v] = m == 1 ? 0 : hi;
}
void push(int v, int lo, int hi) {
    if (mark[v] != 0) {
        int mid = (lo + hi) / 2;
        put(2 * v, mid, mark[v]);
        put(2 * v + 1, hi, mark[v]);
        mark[v] = 0;
    }
}
void pour(int v, int lo, int hi, int p) {
    if (hi < p || units == 0 || room[v] == 0) return;
    if (p <= lo && room[v] <= units) {
        units -= room[v];
        last = edge[v];
        put(v, hi, 1);
        return;
    }
    if (lo == hi) {
        room[v] -= units;
        units = 0;
        last = lo;
        return;
    }
    push(v, lo, hi);
    int mid = (lo + hi) / 2;
    pour(2 * v, lo, mid, p);
    pour(2 * v + 1, mid + 1, hi, p);
    pull(v);
}
long long drain(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) {
        long long got = total[v] - room[v];
        put(v, hi, 2);
        return got;
    }
    push(v, lo, hi);
    int mid = (lo + hi) / 2;
    long long got = 0;
    if (l <= mid) got += drain(2 * v, lo, mid, l, r);
    if (r > mid) got += drain(2 * v + 1, mid + 1, hi, l, r);
    pull(v);
    return got;
}

// ops[i] = (t, a, b, 0): t = 1 sends a van to battery a with b units, t = 2 takes batteries a..b out and empties them.
vector<vector<long long>> chargeRack(int n, const vector<long long>& cap, const vector<array<long long, 4>>& ops) {
    build(1, 1, n, cap);
    vector<vector<long long>> out;
    for (const auto& op : ops) {
        int t = op[0], l = op[1];
        long long r = op[2];  // viz: op
        if (t == 1) {
            units = (int) r;
            last = 0;
            pour(1, 1, n, l);
            out.push_back({last, units});
        } else {
            out.push_back({drain(1, 1, n, l, r)});
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> cap(n);
    for (auto& v : cap) cin >> v;
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
    }
    for (const auto& line : chargeRack(n, cap, ops)) {
        for (size_t i = 0; i < line.size(); i++) cout << (i ? " " : "") << line[i];
        cout << '\n';
    }
    return 0;
}
