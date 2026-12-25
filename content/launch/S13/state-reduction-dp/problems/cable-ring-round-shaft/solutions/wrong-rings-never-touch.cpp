#include <bits/stdc++.h>
using namespace std;

struct Wall {
    int n, m;
    const vector<int>&bend, &cost;
    vector<long long> exact, eased;  // best cost up to a hole; the same when the cable may still slide along the panel
    long long best = LLONG_MAX;

    // the best ring through height start of panel 0; in panel i it stays in low[i]..high[i]
    long long lap(int start, const vector<int>& low, const vector<int>& high, vector<int>& path) {
        int a = start, b = start;
        for (int i = 0; i < n; i++) {
            long long *now = &exact[(size_t)i * m], *soft = &eased[(size_t)i * m];
            const int* row = &cost[(size_t)i * m];
            if (i == 0) now[start] = row[start];
            else {
                const long long* before = soft - m;
                long long w = bend[i - 1];
                for (int x = low[i]; x <= high[i]; x++) {
                    int y = min(max(x, a), b);
                    now[x] = row[x] + before[y] + w * abs(x - y);
                }
                a = low[i], b = high[i];
            }
            long long w = bend[i];
            soft[a] = now[a];
            for (int x = a + 1; x <= b; x++) soft[x] = min(now[x], soft[x - 1] + w);
            for (int x = b - 1; x >= a; x--) soft[x] = min(soft[x], soft[x + 1] + w);
        }
        long long total = 0;
        int x = start;
        path[0] = start;
        for (int i = n - 1; i > 0; i--) {
            long long *now = &exact[(size_t)i * m], *soft = &eased[(size_t)i * m], w = bend[i];
            int y = min(max(x, low[i]), high[i]);
            if (i == n - 1) total = soft[y] + w * abs(x - y);
            while (soft[y] != now[y]) {
                if (y > low[i] && soft[y - 1] + w == soft[y]) y--;
                else y++;
            }
            path[i] = x = y;
        }
        return total;
    }

    void solve(int left, int right, const vector<int>& low, const vector<int>& high) {
        if (left > right) return;
        int start = (left + right) / 2;
        vector<int> path(n);
        long long price = lap(start, low, high, path);  // viz: lap
        best = min(best, price);
        vector<int> below = path;
        for (int i = 0; i < n; i++) below[i] = max(low[i], path[i] - 1);
        solve(left, start - 1, low, below);
        solve(start + 1, right, path, high);
    }
};

// bend[i] is the seam after panel i, cost[i * m + h] a hole, both from 0. Return the smallest total.
long long cheapestRing(int n, int m, const vector<int>& bend, const vector<int>& cost) {
    Wall wall{n, m, bend, cost, vector<long long>(cost.size()), vector<long long>(cost.size())};
    wall.solve(0, m - 1, vector<int>(n, 0), vector<int>(n, m - 1));
    return wall.best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> bend(n), cost((size_t)n * m);
    for (int& w : bend) cin >> w;
    for (int& c : cost) cin >> c;
    cout << cheapestRing(n, m, bend, cost) << '\n';
    return 0;
}
