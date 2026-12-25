#include <bits/stdc++.h>
using namespace std;

// x[i], y[i] are the posts, counter-clockwise. Return the number of good ordered pairs.
long long countRopes(const vector<int>& x, const vector<int>& y, long long p, long long q) {
    int n = x.size();
    vector<long long> rx(2 * n), ry(2 * n), pre(2 * n, 0);
    for (int t = 0; t < 2 * n; t++) {
        rx[t] = x[t % n] - x[0];
        ry[t] = y[t % n] - y[0];
        if (t > 0) pre[t] = pre[t - 1] + rx[t - 1] * ry[t] - ry[t - 1] * rx[t];
    }
    long long most = pre[n] - q, good = 0;
    int lo = 1, hi = 1;
    for (int i = 0; i < n; i++) {
        lo = std::max(lo, i + 1);
        hi = std::max(hi, i + 1);
        auto area = [&](int j) { return (long long)(int)(pre[j] - pre[i] + rx[j] * ry[i] - ry[j] * rx[i]); };
        while (lo < i + n && area(lo) < p) lo++;
        while (hi < i + n && area(hi) <= most) hi++;
        good += std::max(0, hi - lo);  // viz: add
    }
    return good;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long p, q;
    cin >> n >> p >> q;
    vector<int> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << countRopes(x, y, p, q) << '\n';
    return 0;
}
