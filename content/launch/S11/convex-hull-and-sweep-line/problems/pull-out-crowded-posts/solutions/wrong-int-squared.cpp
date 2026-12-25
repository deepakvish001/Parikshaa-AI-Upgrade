#include <bits/stdc++.h>
using namespace std;

struct Gap {
    long long d;
    int a, b;
};

Gap closestIn(vector<array<long long, 3>>& p, int lo, int hi, vector<array<long long, 3>>& tmp) {
    Gap best = {LLONG_MAX, -1, -1};
    if (hi - lo < 2) return best;
    int mid = (lo + hi) / 2;
    long long line = p[mid][0];
    Gap a = closestIn(p, lo, mid, tmp), b = closestIn(p, mid, hi, tmp);
    best = a.d < b.d ? a : b;
    merge(p.begin() + lo, p.begin() + mid, p.begin() + mid, p.begin() + hi, tmp.begin() + lo,
          [](const array<long long, 3>& u, const array<long long, 3>& v) { return u[1] < v[1]; });
    copy(tmp.begin() + lo, tmp.begin() + hi, p.begin() + lo);
    int m = lo;
    for (int i = lo; i < hi; i++) {
        long long dx = p[i][0] - line;
        if (dx * dx >= best.d) continue;
        for (int j = m - 1; j >= lo; j--) {
            long long ex = p[i][0] - tmp[j][0], ey = p[i][1] - tmp[j][1];
            if (ey * ey >= best.d) break;
            long long d = (long long)((int)ex * (int)ex + (int)ey * (int)ey);
            if (d < best.d) best = {d, (int)p[i][2], (int)tmp[j][2]};
        }
        tmp[m++] = p[i];
    }
    return best;
}

long long solveGap(const vector<array<long long, 3>>& order, vector<char>& removed, int k) {
    vector<array<long long, 3>> alive;
    for (auto& q : order)
        if (!removed[q[2]]) alive.push_back(q);
    vector<array<long long, 3>> tmp(alive.size());
    Gap g = closestIn(alive, 0, alive.size(), tmp);
    long long best = g.d;  // viz: run
    if (k > 0) {
        for (int post : {g.a, g.b}) {
            removed[post] = 1;
            best = max(best, solveGap(order, removed, k - 1));
            removed[post] = 0;
        }
    }
    return best;
}

long long widestGap(const vector<long long>& xs, const vector<long long>& ys, int k) {
    vector<array<long long, 3>> order;
    for (size_t i = 0; i < xs.size(); i++) order.push_back({xs[i], ys[i], (long long)i});
    sort(order.begin(), order.end());
    vector<char> removed(xs.size(), 0);
    return solveGap(order, removed, k);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> xs(n), ys(n);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    cout << widestGap(xs, ys, k) << '\n';
    return 0;
}
