#include <bits/stdc++.h>
using namespace std;

// island: corners counter-clockwise; boats: points. Return the number of boats, or -1.
int fewestLamps(const vector<pair<long long, long long>>& island, const vector<pair<long long, long long>>& boats) {
    int n = island.size();
    vector<long long> X(n), Y(n), WX(n), WY(n);
    for (int i = 0; i < n; i++) X[i] = island[i].first, Y[i] = island[i].second;
    long long gx = X[0] + X[n / 3] + X[2 * n / 3], gy = Y[0] + Y[n / 3] + Y[2 * n / 3];
    for (int i = 0; i < n; i++) WX[i] = 3 * X[i] - gx, WY[i] = 3 * Y[i] - gy;
    auto half = [&](long long x, long long y) {
        long long c = WX[0] * y - WY[0] * x;
        return (c > 0 || (c == 0 && WX[0] * x + WY[0] * y > 0)) ? 0 : 1;
    };
    vector<int> reach(2 * n + 1, 0);
    for (auto [px, py] : boats) {
        auto sea = [&](int k) {
            k %= n;
            int j = (k + 1) % n;
            return (X[j] - X[k]) * (py - Y[k]) - (Y[j] - Y[k]) * (px - X[k]) < 0;
        };
        int s;
        if (sea(0)) s = 0;
        else if (sea(n - 1)) s = n - 1;
        else {
            int lo = 1, hi = n - 2;
            while (lo < hi) {
                int mid = (lo + hi + 1) / 2;
                if ((X[mid] - X[0]) * (py - Y[0]) - (Y[mid] - Y[0]) * (px - X[0]) >= 0) lo = mid;
                else hi = mid - 1;
            }
            if (!sea(lo)) continue;
            s = lo;
        }
        long long dx = gx - 3 * px, dy = gy - 3 * py;
        int hd = half(dx, dy);
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            int hm = half(WX[mid], WY[mid]);
            if (hm < hd || (hm == hd && WX[mid] * dy - WY[mid] * dx >= 0)) lo = mid;
            else hi = mid - 1;
        }
        int h = lo;
        lo = 1, hi = (s - h + n) % n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sea(h + mid)) hi = mid;
            else lo = mid + 1;
        }
        int first = (h + lo) % n;
        lo = 0, hi = (h - s + n) % n - 1;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (sea(s + mid)) lo = mid;
            else hi = mid - 1;
        }
        int len = (s + lo - first + n) % n + 1;
        reach[first] = max(reach[first], first + len);  // viz: boat
        reach[first + n] = max(reach[first + n], min(first + n + len, 2 * n));
        if (first + len > n) reach[0] = max(reach[0], first + len - n);
    }
    int far = 0;
    for (int i = 0; i <= 2 * n; i++) {
        far = max({far, i, reach[i]});
        reach[i] = min(far, 2 * n);
    }
    vector<vector<int>> jump = {reach};
    for (int level = 1; (1 << level) <= 2 * n; level++) {
        vector<int> nx(2 * n + 1);
        for (int i = 0; i <= 2 * n; i++) nx[i] = jump.back()[jump.back()[i]];
        jump.push_back(nx);
    }
    int best = -1;
    for (int start = 0; start < n; start++) {
        int cur = start, used = 0, goal = start + n;
        for (int level = (int)jump.size() - 1; level >= 0; level--) {
            if (jump[level][cur] < goal) cur = jump[level][cur], used += 1 << level;
        }
        if (reach[cur] >= goal && (best < 0 || used + 1 < best)) {
            best = used + 1;  // viz: better
        }
        int total = best;  // viz: start
        (void)total;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<long long, long long>> island(n), boats(m);
    for (auto& p : island) cin >> p.first >> p.second;
    for (auto& p : boats) cin >> p.first >> p.second;
    cout << fewestLamps(island, boats) << '\n';
    return 0;
}
