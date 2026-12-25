#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> boothSpots(int n, const vector<long long>& x, const vector<long long>& y) {
    long long uLo = LLONG_MAX, uHi = LLONG_MIN, vLo = LLONG_MAX, vHi = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        long long u = x[i] + y[i], v = x[i] - y[i];
        uLo = std::min(uLo, u), uHi = std::max(uHi, u);
        vLo = std::min(vLo, v), vHi = std::max(vHi, v);  // viz: house
    }
    long long d = ((long long)std::max((int)(uHi - uLo), (int)(vHi - vLo)) + 1) / 2;
    d = std::max(d, 0LL);
    while (true) {
        long long a = uHi - d, b = uLo + d;
        long long p = vHi - d, q = vLo + d;
        long long evenU = (b >> 1) - ((a - 1) >> 1);
        long long evenV = (q >> 1) - ((p - 1) >> 1);
        long long ways = evenU * evenV + (b - a + 1 - evenU) * (q - p + 1 - evenV);
        if (ways > 0 || b < a) return {d, ways};
        d++;
    }
}

int main() {
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    auto [d, ways] = boothSpots(n, x, y);
    cout << d << ' ' << ways << '\n';
    return 0;
}
