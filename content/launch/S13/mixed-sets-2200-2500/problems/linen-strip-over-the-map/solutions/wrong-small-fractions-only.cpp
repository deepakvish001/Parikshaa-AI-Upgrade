#include <bits/stdc++.h>
using namespace std;

// Return {p, q}: the square of the smallest width is p / q in lowest terms.
pair<long long, long long> narrowestStrip(int n, long long W, const vector<int>& x, const vector<int>& y, const vector<int>& g) {
    if (n == 1) return {0, 1};
    vector<array<int, 3>> chests(n);
    for (int i = 0; i < n; i++) chests[i] = {x[i], y[i], g[i]};
    sort(chests.begin(), chests.end());
    vector<pair<int, int>> pairs;
    vector<long long> keys;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            long long dx = chests[j][0] - chests[i][0], dy = chests[j][1] - chests[i][1];
            // two different slopes differ by more than 1/2^22, so this whole number sorts them exactly
            long long slope = dx ? ((dy + 1001 * dx) << 22) / dx : 2002LL << 22;
            keys.push_back(slope << 19 | (long long)pairs.size());
            pairs.push_back({i, j});
        }
    }
    sort(keys.begin(), keys.end());
    vector<int> order(n), place(n);
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) {
        order[i] = place[i] = i;
        pre[i + 1] = pre[i] + chests[i][2];
    }
    long long p = 1, q = 0;
    for (long long key : keys) {
        auto [i, j] = pairs[key & 524287];
        int a = place[i], b = place[j];  // b == a + 1
        long long xi = chests[i][0], yi = chests[i][1];
        long long dx = chests[j][0] - xi, dy = chests[j][1] - yi, length = dx * dx + dy * dy;
        int up = lower_bound(pre.begin(), pre.end(), pre[a] + W) - pre.begin();
        if (up <= n) {
            const auto& other = chests[order[up - 1]];
            long long area = dx * (other[1] - yi) - dy * (other[0] - xi);
            if (area * area * q < p * length) p = area * area, q = length;
        }
        int down = int(upper_bound(pre.begin(), pre.end(), pre[b + 1] - W) - pre.begin()) - 1;
        if (down >= 0) {
            const auto& other = chests[order[down]];
            long long area = dx * (other[1] - yi) - dy * (other[0] - xi);
            if ((int)(area * area * q) < (int)(p * length)) p = area * area, q = length;
        }
        order[a] = j, order[b] = i;  // viz: turn
        place[i] = b, place[j] = a;
        pre[b] = pre[a] + chests[j][2];
    }
    long long d = __gcd(p, q);
    return {p / d, q / d};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long W;
    cin >> n >> W;
    vector<int> x(n), y(n), g(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i] >> g[i];
    auto [p, q] = narrowestStrip(n, W, x, y, g);
    cout << p << ' ' << q << '\n';
    return 0;
}
