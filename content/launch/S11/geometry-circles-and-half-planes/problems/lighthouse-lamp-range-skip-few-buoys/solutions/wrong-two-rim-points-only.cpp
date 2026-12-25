#include <bits/stdc++.h>
using namespace std;

struct Circle {
    double x, y, r2;
    int rim[3], count;
    bool has(const pair<int, int>& p) const {
        return (p.first - x) * (p.first - x) + (p.second - y) * (p.second - y) <= r2 * 1.0000000001 + 1e-7;
    }
};

// Smallest circle of points already in random order.
static Circle circleOf(const vector<pair<int, int>>& p) {
    Circle c{(double)p[0].first, (double)p[0].second, 0, {0, 0, 0}, 1};
    for (int i = 1; i < (int)p.size(); i++) {
        if (c.has(p[i])) continue;
        c = {(double)p[i].first, (double)p[i].second, 0, {i, 0, 0}, 1};
        for (int j = 0; j < i; j++) {
            if (c.has(p[j])) continue;
            double bx = p[j].first - p[i].first, by = p[j].second - p[i].second, b2 = bx * bx + by * by;
            c = {p[i].first + bx / 2, p[i].second + by / 2, b2 / 4, {i, j, 0}, 2};
            for (int t = 0; t < j; t++) {
                if (c.has(p[t])) continue;
                double dx = p[t].first - p[i].first, dy = p[t].second - p[i].second, c2 = dx * dx + dy * dy;
                double d = 2 * (bx * dy - by * dx);
                if (d == 0) continue;
                double ux = (dy * b2 - by * c2) / d, uy = (bx * c2 - dx * b2) / d;
                c = {p[i].first + ux, p[i].second + uy, ux * ux + uy * uy, {i, j, t}, 3};
            }
        }
    }
    return c;
}

static void search(const vector<pair<int, int>>& p, int left, double& best) {
    Circle c = circleOf(p);
    best = min(best, c.r2);  // viz: circle
    if (left == 0) return;
    // Move the rim buoys to the front, so that the next circles are found early.
    vector<pair<int, int>> front = p;
    sort(c.rim, c.rim + c.count);
    for (int s = 0; s < c.count; s++) swap(front[s], front[c.rim[s]]);
    for (int s = 0; s < min(c.count, 2); s++) {
        vector<pair<int, int>> rest = front;
        rest.erase(rest.begin() + s);
        search(rest, left - 1, best);  // viz: skip
    }
}
// k buoys may stay dark. Return the smallest range.
double smallestRange(int k, vector<pair<int, int>> buoys) {
    mt19937 gen(987654321);
    shuffle(buoys.begin(), buoys.end(), gen);
    double best = 1e18;
    search(buoys, k, best);
    return sqrt(best);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<pair<int, int>> buoys(n);
    for (auto& p : buoys) cin >> p.first >> p.second;
    cout << fixed << setprecision(9) << smallestRange(k, buoys) << '\n';
    return 0;
}
