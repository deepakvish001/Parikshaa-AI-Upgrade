#include <bits/stdc++.h>
using namespace std;

const long long GONE = (long long)4e18;
int sz;
vector<long long> low, lazyd;

void pushDown(int v) {
    if (!lazyd[v]) return;
    for (int c = 2 * v; c <= 2 * v + 1; c++) {
        low[c] -= lazyd[v];
        lazyd[c] += lazyd[v];
    }
    lazyd[v] = 0;
}

int sweep(int v) {
    if (low[v] > 0) return 0;
    if (v >= sz) {
        low[v] = GONE;  // viz: late
        return 1;
    }
    pushDown(v);
    int found = sweep(2 * v);
    found += sweep(2 * v + 1);
    low[v] = min(low[2 * v], low[2 * v + 1]);
    return found;
}

int takeDays(int v, int lo, int hi, int l, int r, int d) {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) {
        low[v] -= d;
        lazyd[v] += d;
        return sweep(v);
    }
    pushDown(v);
    int mid = (lo + hi) / 2;
    int found = takeDays(2 * v, lo, mid, l, r, d);
    found += takeDays(2 * v + 1, mid + 1, hi, l, r, d);
    low[v] = min(low[2 * v], low[2 * v + 1]);
    return found;
}

void issueAgain(int i, int d) {
    int v = sz + i - 1;
    for (int shift = __lg(sz); shift > 0; shift--) pushDown(v >> shift);
    low[v] = d;  // viz: again
    for (v /= 2; v; v /= 2) low[v] = min(low[2 * v], low[2 * v + 1]);
}

// events[k] is {1, l, r, d} or {2, i, d, 0}. Return the count of every event of type 1.
vector<int> overdueNotices(int n, const vector<int>& days, const vector<array<int, 4>>& events) {
    sz = 1;
    while (sz < n) sz *= 2;
    low.assign(2 * sz, GONE);
    lazyd.assign(2 * sz, 0);
    for (int i = 0; i < n; i++) low[sz + i] = days[i];
    for (int v = sz - 1; v > 0; v--) low[v] = min(low[2 * v], low[2 * v + 1]);
    vector<int> out;
    for (auto& e : events) {
        if (e[0] == 1) out.push_back(takeDays(1, 1, sz, e[1], e[2], e[3]));
        else issueAgain(e[1], e[2]);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> days(n);
    for (int& x : days) cin >> x;
    vector<array<int, 4>> events(q);
    for (auto& e : events) {
        cin >> e[0] >> e[1] >> e[2];
        e[3] = 0;
        if (e[0] == 1) cin >> e[3];
    }
    for (int x : overdueNotices(n, days, events)) cout << x << '\n';
    return 0;
}
