#include <bits/stdc++.h>
using namespace std;

// knots[i] is {x, y}. Return the best distance.
double widestCut(const vector<pair<int, int>>& knots) {
    const double PI = acos(-1.0);
    vector<pair<double, double>> polar, ranges;
    double low = 0, high = 1e9;
    for (auto [x, y] : knots) {
        double angle = atan2((double)y, (double)x);
        if (angle < 0) angle += PI;
        if (angle >= PI) angle -= PI;
        double p = hypot((double)x, (double)y);
        polar.push_back({angle, p});
        high = min(high, p);  // viz: knot
    }
    for (int step = 0; step < 45; step++) {
        double d = (low + high) / 2, reach = 0;
        ranges.clear();
        for (auto [angle, p] : polar) {
            double half = asin(min(1.0, d / p));
            double start = angle - half;
            if (start < 0) start += PI;
            double end = start + 2 * half;
            ranges.push_back({start, end});
            reach = max(reach, end - PI);
        }
        sort(ranges.begin(), ranges.end());
        bool open = false;
        for (auto [start, end] : ranges) {
            if (start > reach) {
                open = true;
                break;
            }
            reach = max(reach, end);
        }
        if (open || reach < PI) low = d;
        else high = d;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> knots(n);
    for (auto& k : knots) cin >> k.first >> k.second;
    cout << fixed << setprecision(9) << widestCut(knots) << '\n';
    return 0;
}
