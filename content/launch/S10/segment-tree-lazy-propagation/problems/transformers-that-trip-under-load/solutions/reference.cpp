#include <bits/stdc++.h>
using namespace std;

long long low[400005], pending[400005];

void build(int v, int lo, int hi, const vector<long long>& cap) {
    if (lo == hi) {
        low[v] = cap[lo - 1];
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, cap);
    build(2 * v + 1, mid + 1, hi, cap);
    low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
}
void take(int v, long long x) {
    low[v] -= x;
    pending[v] += x;
}
void push(int v) {
    if (pending[v] != 0) {
        take(2 * v, pending[v]);
        take(2 * v + 1, pending[v]);
        pending[v] = 0;
    }
}
int load(int v, int lo, int hi, int l, int r, long long x) {
    if (l <= lo && hi <= r && low[v] >= x) {
        take(v, x);
        return 0;
    }
    if (lo == hi) {
        low[v] = 1000000000000000000LL;
        return 1;
    }
    push(v);
    int mid = (lo + hi) / 2;
    int trips = 0;
    if (l <= mid) trips += load(2 * v, lo, mid, l, r, x);
    if (r > mid) trips += load(2 * v + 1, mid + 1, hi, l, r, x);
    low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
    return trips;
}
void fit(int v, int lo, int hi, int i, long long c) {
    if (lo == hi) {
        low[v] = c;
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (i <= mid) fit(2 * v, lo, mid, i, c);
    else fit(2 * v + 1, mid + 1, hi, i, c);
    low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
}

// ops[i] = (t, l, r, x): t = 1 adds load x to transformers l..r, t = 2 replaces transformer l by one of capacity r.
vector<long long> tripCounts(int n, const vector<long long>& cap, const vector<array<long long, 4>>& ops) {
    build(1, 1, n, cap);
    vector<long long> out;
    for (const auto& op : ops) {
        int t = op[0], l = op[1], r = op[2], x = op[3];  // viz: op
        if (t == 1) out.push_back(load(1, 1, n, l, r, x));
        else fit(1, 1, n, l, r);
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
        if (op[0] == 1) cin >> op[3];
    }
    for (long long v : tripCounts(n, cap, ops)) cout << v << '\n';
    return 0;
}
