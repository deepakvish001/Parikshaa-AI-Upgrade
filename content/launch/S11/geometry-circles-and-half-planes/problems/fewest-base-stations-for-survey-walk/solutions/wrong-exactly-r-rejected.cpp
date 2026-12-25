#include <bits/stdc++.h>
using namespace std;

// Is the smallest circle around p[from..to) at most R? Exact 64-bit integers.
static bool fits(const vector<pair<int, int>>& p, int from, int to, long long R) {
    static mt19937 gen(12345);
    vector<pair<int, int>> s(p.begin() + from, p.begin() + to);
    shuffle(s.begin(), s.end(), gen);
    long long ax = s[0].first, ay = s[0].second, d = 1, ux = 0, uy = 0;
    auto inside = [&](int k) {
        long long qx = s[k].first - ax, qy = s[k].second - ay;
        return d * (qx * qx + qy * qy) <= 2 * (qx * ux + qy * uy);
    };
    for (int i = 1; i < (int)s.size(); i++) {
        if (inside(i)) continue;
        ax = s[i].first, ay = s[i].second, d = 1, ux = 0, uy = 0;
        for (int j = 0; j < i; j++) {
            if (inside(j)) continue;
            long long bx = s[j].first - ax, by = s[j].second - ay, b2 = bx * bx + by * by;
            d = 2, ux = bx, uy = by;
            for (int k = 0; k < j; k++) {
                if (inside(k)) continue;
                long long cx = s[k].first - ax, cy = s[k].second - ay, c2 = cx * cx + cy * cy;
                d = 2 * (bx * cy - by * cx);
                ux = cy * b2 - by * c2;
                uy = bx * c2 - cx * b2;
                if (d < 0) d = -d, ux = -ux, uy = -uy;
            }
        }
        if (ux * ux + uy * uy >= R * R * d * d && (ux != 0 || uy != 0)) return false;
    }
    return true;
}
// pegs in order, R is the range. Return the number of stations.
int fewestStations(int R, const vector<pair<int, int>>& pegs) {
    int n = pegs.size(), start = 0, stations = 0;
    while (start < n) {
        int end = start + 1, step = 1;
        while (end + step <= n && fits(pegs, start, end + step, R)) {
            end += step;  // viz: grow
            step *= 2;
        }
        for (step /= 2; step > 0; step /= 2) {
            if (end + step <= n && fits(pegs, start, end + step, R)) {
                end += step;  // viz: fine
            }
        }
        stations++;  // viz: group
        start = end;
    }
    return stations;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, R;
    cin >> n >> R;
    vector<pair<int, int>> pegs(n);
    for (auto& p : pegs) cin >> p.first >> p.second;
    cout << fewestStations(R, pegs) << '\n';
    return 0;
}
