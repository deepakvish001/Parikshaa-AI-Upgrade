#include <bits/stdc++.h>
using namespace std;

const long long HUGE_V = 1000000000000000LL;
long long low[400005], high[400005], shiftBy[400005], bottom[400005], top[400005];

long long clip(long long y, long long b, long long c) {
    return y < b ? b : (y > c ? c : y);
}
void pull(int v) {
    low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
    high[v] = high[2 * v] > high[2 * v + 1] ? high[2 * v] : high[2 * v + 1];
}
void apply(int v, long long a, long long b, long long c) {
    low[v] = clip(low[v] + a, b, c);
    high[v] = clip(high[v] + a, b, c);
    shiftBy[v] += a;
    bottom[v] = clip(bottom[v] + a, b, c);
    top[v] = clip(top[v] + a, b, c);
}
void build(int v, int lo, int hi, const vector<long long>& charge) {
    shiftBy[v] = 0;
    bottom[v] = -HUGE_V;
    top[v] = HUGE_V;
    if (lo == hi) {
        low[v] = high[v] = charge[lo - 1];
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, charge);
    build(2 * v + 1, mid + 1, hi, charge);
    pull(v);
}
void push(int v) {
    apply(2 * v, shiftBy[v], bottom[v], top[v]);
    apply(2 * v + 1, shiftBy[v], bottom[v], top[v]);
    shiftBy[v] = 0;
    bottom[v] = -HUGE_V;
    top[v] = HUGE_V;
}
void update(int v, int lo, int hi, int l, int r, long long x, long long C) {
    if (l <= lo && hi <= r) {
        apply(v, x, 0, C);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) update(2 * v, lo, mid, l, r, x, C);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, x, C);
    pull(v);
}
void ask(int v, int lo, int hi, int l, int r, long long* least, long long* most) {
    if (l <= lo && hi <= r) {
        if (low[v] < *least) *least = low[v];
        if (high[v] > *most) *most = high[v];
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) ask(2 * v, lo, mid, l, r, least, most);
    if (r > mid) ask(2 * v + 1, mid + 1, hi, l, r, least, most);
}

// ops[i] = (t, l, r, x): t = 1 pushes x units into (or draws from) batteries l..r, t = 2 asks for the lowest and highest charge.
vector<vector<long long>> bankLevels(int n, long long C, const vector<long long>& charge, const vector<array<long long, 4>>& ops) {
    build(1, 1, n, charge);
    vector<vector<long long>> out;
    for (const auto& op : ops) {
        int t = op[0], l = op[1], r = op[2], x = op[3];  // viz: op
        if (t == 1) {
            update(1, 1, n, l, r, x, C);
        } else {
            long long least = HUGE_V, most = -HUGE_V;
            ask(1, 1, n, l, r, &least, &most);
            out.push_back({least, most});
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    long long C;
    cin >> C;
    vector<long long> charge(n);
    for (auto& v : charge) cin >> v;
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
        if (op[0] == 1) cin >> op[3];
    }
    for (const auto& line : bankLevels(n, C, charge, ops)) {
        for (size_t i = 0; i < line.size(); i++) cout << (i ? " " : "") << line[i];
        cout << '\n';
    }
    return 0;
}
