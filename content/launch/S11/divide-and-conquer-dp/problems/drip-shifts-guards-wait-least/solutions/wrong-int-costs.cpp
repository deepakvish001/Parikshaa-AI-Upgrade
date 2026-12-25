#include <bits/stdc++.h>
using namespace std;

// t[0..n-1] are the minutes. Return the smallest total guard-minutes.
static vector<long long> p, prv, cur;

void solve(int lo, int hi, int a, int b) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, cut = a;
    long long best = LLONG_MAX;
    for (int j = a; j <= min(b, mid - 1); j++) {
        long long value = prv[j] + (int)((p[mid] - p[j]) * (mid - j));
        if (value < best) { best = value; cut = j; }
    }
    cur[mid] = best;  // viz: fill
    solve(lo, mid - 1, a, cut);
    solve(mid + 1, hi, cut, b);
}

long long leastGuard(int n, int k, vector<int> t) {
    sort(t.begin(), t.end());
    p.assign(n + 1, 0);
    prv.assign(n + 1, 0);
    for (int i = 0; i < n; i++) p[i + 1] = p[i] + t[i];
    for (int i = 0; i <= n; i++) prv[i] = p[i] * i;
    for (int layer = 2; layer <= k; layer++) {
        cur.assign(n + 1, 0);
        solve(layer, n, layer - 1, n - 1);
        prv = cur;
    }
    return prv[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    cout << leastGuard(n, k, t) << '\n';
    return 0;
}
