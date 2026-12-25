#include <bits/stdc++.h>
using namespace std;

struct P { long long x, y; };
static bool litWall(const vector<int>& xs, const vector<int>& ys, int e, long long x, long long y) {
    int f = e + 1 < (int)xs.size() ? e + 1 : 0;
    return (long long)(xs[f] - xs[e]) * (y - ys[e]) - (long long)(ys[f] - ys[e]) * (x - xs[e]) <= 0;
}
static int halfOf(P base, P v) {
    long long s = base.x * v.y - base.y * v.x;
    return (s > 0 || (s == 0 && base.x * v.x + base.y * v.y > 0)) ? 0 : 1;
}
static int sliceOf(const vector<int>& xs, const vector<int>& ys, P o, P d) {
    P base{3LL * xs[0] - o.x, 3LL * ys[0] - o.y};
    int h = halfOf(base, d), low = 0, high = (int)xs.size() - 1;
    while (low < high) {
        int m = (low + high + 1) / 2;
        P v{3LL * xs[m] - o.x, 3LL * ys[m] - o.y};
        int g = halfOf(base, v);
        if (g < h || (g == h && v.x * d.y - v.y * d.x >= 0)) low = m;
        else high = m - 1;
    }
    return low;
}
static pair<int, int> stretchOf(const vector<int>& xs, const vector<int>& ys, P o, long long x, long long y) {
    int n = xs.size();
    P d{3 * x - o.x, 3 * y - o.y};
    if (d.x == 0 && d.y == 0) return {0, 0};
    int inside = sliceOf(xs, ys, o, d);
    if (!litWall(xs, ys, inside, x, y)) return {0, 0};
    int dark = sliceOf(xs, ys, o, P{-d.x, -d.y});
    int low = 0, high = (inside - dark + n) % n;
    while (high - low > 1) {
        int m = (low + high) / 2;
        if (litWall(xs, ys, (dark + m) % n, x, y)) high = m;
        else low = m;
    }
    int start = (dark + high) % n;
    low = 0, high = (dark - inside + n) % n;
    while (high - low > 1) {
        int m = (low + high) / 2;
        if (litWall(xs, ys, (inside + m) % n, x, y)) low = m;
        else high = m;
    }
    return {start, (inside + high - start + n) % n};
}
// corners counter-clockwise, lamps at (a, b) and (c, d). Return {lit by one or more, lit by both}.
pair<int, int> litSides(int n, const vector<int>& xs, const vector<int>& ys, int a, int b, int c, int d) {
    int i = n / 3, j = 2 * n / 3;
    P o{(long long)xs[0] + xs[i] + xs[j], (long long)ys[0] + ys[i] + ys[j]};
    auto [s1, l1] = stretchOf(xs, ys, o, a, b);
    auto [s2, l2] = stretchOf(xs, ys, o, c, d);
    int gap = (s2 - s1 + n) % n;
    int both = max(0, min(l1, gap + l2) - gap) + max(0, min(l1, gap + l2 - n));
    return {l1 + l2 - both, both};  // viz: night
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> xs(n), ys(n);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    while (q--) {
        int a, b, c, d;
        cin >> a >> b >> c >> d;
        auto [one, both] = litSides(n, xs, ys, a, b, c, d);
        cout << one << ' ' << both << '\n';
    }
    return 0;
}
