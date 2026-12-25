#include <bits/stdc++.h>
using namespace std;

// Forward costs p a notch, backward q. Return the smallest total.
long long leastEnergy(int n, long long M, long long p, long long q, vector<long long> a) {
    sort(a.begin(), a.end());
    vector<long long> b(2 * n), pre(2 * n + 1, 0);
    for (int i = 0; i < n; i++) {
        b[i] = a[i];
        b[i + n] = a[i] + M;
    }
    for (int i = 0; i < 2 * n; i++) pre[i + 1] = pre[i] + b[i];
    long long reach = p * M / (p + q), best = LLONG_MAX;
    int lo = 0, mid = 0, hi = 0;
    for (int k = 0; k < n; k++) {
        long long x = a[k] + M;
        while (hi < 2 * n && b[hi] <= x) hi++;
        while (b[lo] <= x - M) lo++;
        while (b[mid] < x - reach) mid++;
        long long back = q * ((M - x) * (mid - lo) + pre[mid] - pre[lo]);
        long long forth = p * (x * (hi - mid) - (pre[hi] - pre[mid]));
        long long total = back + forth;  // viz: try
        best = min(best, total);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long M, p, q;
    cin >> n >> M >> p >> q;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    cout << leastEnergy(n, M, p, q, a) << '\n';
    return 0;
}
