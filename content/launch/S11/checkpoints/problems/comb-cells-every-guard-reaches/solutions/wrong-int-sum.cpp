#include <bits/stdc++.h>
using namespace std;

// pairs (p, q) with p, q >= 0 and p + q <= m
long long triangle(long long m) {
    if (m < 0) return 0;
    long long a = m + 1, b = m + 2;
    return a % 2 == 0 ? (a / 2) * b : a * (b / 2);
}

long long cellsForAll(int n, const vector<long long>& x, const vector<long long>& y, const vector<long long>& r) {
    const long long big = 10000000000LL;
    long long lx = -big, ly = -big, ls = -big, hx = big, hy = big, hs = big;
    for (int i = 0; i < n; i++) {
        lx = max(lx, x[i] - r[i]), hx = min(hx, x[i] + r[i]);  // viz: guard
        ly = max(ly, y[i] - r[i]), hy = min(hy, y[i] + r[i]);
        ls = max(ls, (long long)((int)x[i] + (int)y[i] - (int)r[i])), hs = min(hs, (long long)((int)x[i] + (int)y[i] + (int)r[i]));
    }
    if (lx > hx || ly > hy || ls > hs) return 0;
    auto upto = [&](long long s) {
        long long m = s - lx - ly, w = hx - lx + 1, h = hy - ly + 1;
        return triangle(m) - triangle(m - w) - triangle(m - h) + triangle(m - w - h);
    };
    long long low = upto(ls - 1);  // viz: low
    return upto(hs) - low;  // viz: high
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n), r(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i] >> r[i];
    cout << cellsForAll(n, x, y, r) << '\n';
    return 0;
}
