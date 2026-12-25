#include <bits/stdc++.h>
using namespace std;

long long total[400005], live_[400005];
bool flip_[400005];

void build(int v, int lo, int hi, const vector<long long>& load, const vector<long long>& on) {
    if (lo == hi) {
        total[v] = load[lo - 1];
        live_[v] = load[lo - 1] * on[lo - 1];
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, load, on);
    build(2 * v + 1, mid + 1, hi, load, on);
    total[v] = total[2 * v] + total[2 * v + 1];
    live_[v] = live_[2 * v] + live_[2 * v + 1];
}
void press(int v) {
    live_[v] = total[v] - live_[v];
    flip_[v] = !flip_[v];
}
void push(int v) {
    if (flip_[v]) {
        press(2 * v);
        press(2 * v + 1);
        flip_[v] = false;
    }
}
void toggle(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) {
        press(v);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) toggle(2 * v, lo, mid, l, r);
    if (r > mid) toggle(2 * v + 1, mid + 1, hi, l, r);
    live_[v] = live_[2 * v] + live_[2 * v + 1];
}
long long ask(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return live_[v];
    push(v);
    int mid = (lo + hi) / 2;
    long long res = 0;
    if (l <= mid) res += ask(2 * v, lo, mid, l, r);
    if (r > mid) res += ask(2 * v + 1, mid + 1, hi, l, r);
    return res;
}

// ops[i] = (t, l, r, 0): t = 1 toggles switches l..r, t = 2 asks for the ON load of l..r.
vector<long long> feederLoad(int n, const vector<long long>& load, const vector<long long>& on, const vector<array<long long, 4>>& ops) {
    build(1, 1, n, load, on);
    vector<long long> out;
    for (const auto& op : ops) {
        int t = op[0], l = op[1], r = op[2];  // viz: op
        if (t == 1) toggle(1, 1, n, l, r);
        else out.push_back(ask(1, 1, n, l, r));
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
    vector<long long> on(n);
    for (auto& v : on) cin >> v;
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
    }
    for (long long v : feederLoad(n, load, on, ops)) cout << v << '\n';
    return 0;
}
