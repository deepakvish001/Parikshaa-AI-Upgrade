#include <bits/stdc++.h>
using namespace std;

// Posts are (x[i], y[i]), counter-clockwise. Return the number of allowed fences.
long long countFences(int n, long long k, const vector<int>& x, const vector<int>& y) {
    vector<long long> px(2 * n), py(2 * n);
    vector<float> area(2 * n + 1, 0);
    for (int t = 0; t < 2 * n; t++) {
        px[t] = x[t % n] - x[0];
        py[t] = y[t % n] - y[0];
    }
    for (int t = 0; t < 2 * n; t++) {
        int u = (t + 1) % n;
        area[t + 1] = area[t] + px[t] * py[u] - px[u] * py[t];
    }
    float total = area[n];
    long long found = 0;
    int lo = 1, hi = 1;
    for (int i = 0; i < n; i++) {
        auto part = [&](int j) { return area[j] - area[i] + px[j] * py[i] - px[i] * py[j]; };
        if (lo <= i) lo = i + 1;
        while (lo < i + n && part(lo) < k) lo++;
        if (hi < lo) hi = lo;
        while (hi < i + n && part(hi) <= total - k) hi++;
        found += hi - lo;  // viz: post
    }
    return found / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << countFences(n, k, x, y) << '\n';
    return 0;
}
