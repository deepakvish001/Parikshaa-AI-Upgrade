#include <bits/stdc++.h>
using namespace std;

long long turnOf(long long ax, long long ay, long long bx, long long by, long long cx, long long cy) {
    long long v = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    return (v > 0) - (v < 0);
}

// the first two sides that meet where they should not, or {-1, -1}
pair<int, int> badPair(const vector<long long>& x, const vector<long long>& y) {
    int n = x.size();
    for (int i = 0; i < n; i++) {
        int i1 = (i + 1) % n, i2 = (i + 2) % n;
        long long ax = x[i], ay = y[i], bx = x[i1], by = y[i1];  // viz: side
        if (turnOf(ax, ay, bx, by, x[i2], y[i2]) == 0 && (ax - bx) * (x[i2] - bx) + (ay - by) * (y[i2] - by) > 0) return {i, i1};
        for (int j = i + 2; j < n - (i == 0); j++) {
            int j1 = (j + 1) % n;
            long long px = x[j], py = y[j], qx = x[j1], qy = y[j1];
            if (min(px, qx) > max(ax, bx) || max(px, qx) < min(ax, bx) || min(py, qy) > max(ay, by) || max(py, qy) < min(ay, by)) continue;
            if (turnOf(ax, ay, bx, by, px, py) * turnOf(ax, ay, bx, by, qx, qy) > 0) continue;
            if (turnOf(px, py, qx, qy, ax, ay) * turnOf(px, py, qx, qy, bx, by) > 0) continue;
            return {i, j};
        }
    }
    return {-1, -1};
}

// Corner i of the list is (x[i], y[i]). Return 0, k or -1.
int swappedPair(vector<long long> x, vector<long long> y) {
    int n = x.size();
    auto found = badPair(x, y);
    if (found.first < 0) return 0;
    set<int> near;
    for (int side : {found.first, found.second})
        for (int step = -1; step <= 1; step++) near.insert((side + step + n) % n);
    for (int k : near) {
        int other = (k + 1) % n;
        swap(x[k], x[other]);
        swap(y[k], y[other]);
        bool good = badPair(x, y).first < 0;
        swap(x[k], x[other]);
        swap(y[k], y[other]);
        if (good) return k + 1;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << swappedPair(x, y) << '\n';
    return 0;
}
