#include <bits/stdc++.h>
using namespace std;

const long long LOWEST = -100000000000000000LL;
long long now[400005], peak[400005], ta[400005], tb[400005], tA[400005], tB[400005];
int wiped[400005];

long long larger(long long x, long long y) {
    return x > y ? x : y;
}
void pull(int v) {
    now[v] = larger(now[2 * v], now[2 * v + 1]);
    peak[v] = larger(peak[2 * v], peak[2 * v + 1]);
}
void clearTag(int v) {
    ta[v] = 0;
    tb[v] = tA[v] = tB[v] = LOWEST;
    wiped[v] = 0;
}
void build(int v, int lo, int hi, const vector<long long>& load) {
    clearTag(v);
    if (lo == hi) {
        now[v] = peak[v] = load[lo - 1];
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, load);
    build(2 * v + 1, mid + 1, hi, load);
    pull(v);
}
void apply(int v, long long a, long long b, long long A, long long B, int wipe) {
    long long reached = larger(now[v] + A, B);
    peak[v] = wipe ? reached : larger(peak[v], reached);
    now[v] = larger(now[v] + a, b);
    long long path = larger(ta[v] + A, LOWEST);
    long long fixed = larger(tb[v] + A, B);
    if (wipe) {
        tA[v] = path;
        tB[v] = larger(fixed, LOWEST);
        wiped[v] = 1;
    } else {
        tA[v] = larger(tA[v], path);
        tB[v] = larger(tB[v], fixed);
    }
    ta[v] = larger(ta[v] + a, LOWEST);
    tb[v] = larger(tb[v] + a, b);
}
void push(int v) {
    apply(2 * v, ta[v], tb[v], tA[v], tB[v], wiped[v]);
    apply(2 * v + 1, ta[v], tb[v], tA[v], tB[v], wiped[v]);
    clearTag(v);
}
void update(int v, int lo, int hi, int l, int r, long long a, long long b, int wipe) {
    if (l <= lo && hi <= r) {
        apply(v, a, b, a, b, wipe);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) update(2 * v, lo, mid, l, r, a, b, wipe);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, a, b, wipe);
    pull(v);
}
long long ask(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return peak[v];
    push(v);
    int mid = (lo + hi) / 2;
    long long res = LOWEST;
    if (l <= mid) res = ask(2 * v, lo, mid, l, r);
    if (r > mid) res = larger(res, ask(2 * v + 1, mid + 1, hi, l, r));
    return res;
}

// ops[i] = (t, l, r, x): t = 1 adds x, t = 2 sets the load to x, t = 3 asks for the highest recorded peak, t = 4 resets the recorders.
vector<long long> peakRecorder(int n, const vector<long long>& load, const vector<array<long long, 4>>& ops) {
    build(1, 1, n, load);
    vector<long long> out;
    for (const auto& op : ops) {
        int t = op[0], l = op[1], r = op[2];
        long long x = op[3];  // viz: op
        if (t == 1) update(1, 1, n, l, r, x, LOWEST, 0);
        else if (t == 2) update(1, 1, n, l, r, LOWEST, x, 0);
        else if (t == 3) out.push_back(ask(1, 1, n, l, r));
        else update(1, 1, n, l, r, 0, LOWEST, 1);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> load(n);
    for (auto& v : load) cin >> v;
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
        if (op[0] == 1 || op[0] == 2) cin >> op[3];
    }
    for (long long v : peakRecorder(n, load, ops)) cout << v << '\n';
    return 0;
}
