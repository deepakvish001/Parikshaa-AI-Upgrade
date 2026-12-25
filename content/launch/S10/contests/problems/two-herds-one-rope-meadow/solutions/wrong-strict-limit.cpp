#include <bits/stdc++.h>
using namespace std;

static long long common(long long a, long long b) {
    a = llabs(a);
    b = llabs(b);
    while (b) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}
// Posts (x[k], y[k]) counter-clockwise. Return the number of fair ropes.
long long fairRopes(int n, const vector<long long>& x, const vector<long long>& y, long long d) {
    vector<long long> xs(2 * n), ys(2 * n), area(2 * n, 0), edge(2 * n, 0);
    for (int k = 0; k < 2 * n; k++) {
        xs[k] = x[k % n] - x[0];
        ys[k] = y[k % n] - y[0];
    }
    for (int k = 0; k + 1 < 2 * n; k++) {
        area[k + 1] = area[k] + xs[k] * ys[k + 1] - ys[k] * xs[k + 1];
        edge[k + 1] = edge[k] + common(xs[k + 1] - xs[k], ys[k + 1] - ys[k]);
    }
    long long inside = (area[n] - edge[n] + 2) / 2;
    auto diff = [&](int i, int j) {
        long long rope = common(xs[j] - xs[i], ys[j] - ys[i]);
        long long twice = area[j] - area[i] + xs[j] * ys[i] - ys[j] * xs[i];
        long long one = (twice - (edge[j] - edge[i] + rope) + 2) / 2;
        return 2 * one - inside + rope - 1;
    };
    long long total = 0;
    int lo = 0, hi = 0;
    for (int i = 0; i < n; i++) {
        int last = i + n - 2;
        lo = lo > i + 2 ? lo : i + 2;
        while (lo <= last && diff(i, lo) <= -d) lo++;
        hi = hi > lo ? hi : lo;
        while (hi <= last && diff(i, hi) < d) hi++;
        total += hi - lo;  // viz: count
    }
    return total / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << fairRopes(n, x, y, d) << '\n';
    return 0;
}
