#include <bits/stdc++.h>
using namespace std;

int cnt[400005][10];
int shift_[400005];

void pull(int v) {
    for (int d = 0; d < 10; d++) cnt[v][d] = cnt[2 * v][d] + cnt[2 * v + 1][d];
}
void build(int v, int lo, int hi, const vector<long long>& dial) {
    if (lo == hi) {
        cnt[v][dial[lo - 1]] = 1;
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, dial);
    build(2 * v + 1, mid + 1, hi, dial);
    pull(v);
}
void turn(int v, int k) {
    int moved[10];
    for (int d = 0; d < 10; d++) moved[(d + k) % 10] = cnt[v][d];
    for (int d = 0; d < 10; d++) cnt[v][d] = moved[d];
    shift_[v] = (shift_[v] + k) % 10;
}
void push(int v) {
    if (shift_[v]) {
        turn(2 * v, shift_[v]);
        turn(2 * v + 1, shift_[v]);
        shift_[v] = 0;
    }
}
void update(int v, int lo, int hi, int l, int r, int k) {
    if (l <= lo && hi <= r) {
        turn(v, k);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) update(2 * v, lo, mid, l, r, k);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, k);
    pull(v);
}
long long ask(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) {
        long long s = 0;
        for (int d = 0; d < 10; d++) s += 1LL * d * cnt[v][d];
        return s;
    }
    push(v);
    int mid = (lo + hi) / 2;
    long long res = 0;
    if (l <= mid) res += ask(2 * v, lo, mid, l, r);
    if (r > mid) res += ask(2 * v + 1, mid + 1, hi, l, r);
    return res;
}

// ops[i] = (t, l, r, k): t = 1 adds k units to meters l..r, t = 2 asks for the digit total of l..r.
vector<long long> dialSum(int n, const vector<long long>& dial, const vector<array<long long, 4>>& ops) {
    build(1, 1, n, dial);
    vector<long long> out;
    for (const auto& op : ops) {
        int t = op[0], l = op[1], r = op[2], k = op[3] % 10;  // viz: op
        if (t == 1) update(1, 1, n, l, r, k);
        else out.push_back(ask(1, 1, n, l, r));
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> dial(n);
    for (auto& v : dial) cin >> v;
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
        if (op[0] == 1) cin >> op[3];
    }
    for (long long v : dialSum(n, dial, ops)) cout << v << '\n';
    return 0;
}
