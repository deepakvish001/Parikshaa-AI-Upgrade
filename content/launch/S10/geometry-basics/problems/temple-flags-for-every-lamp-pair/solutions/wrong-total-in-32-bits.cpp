#include <bits/stdc++.h>
using namespace std;

// Post i is at (x[i], y[i]). Return the sum of twice the areas of all flags.
long long totalCloth(const vector<int>& x, const vector<int>& y) {
    vector<pair<long long, long long>> points;
    for (size_t i = 0; i < x.size(); i++) {
        long long a = x[i], b = y[i];
        if (b < 0 || (b == 0 && a < 0)) a = -a, b = -b;
        points.push_back({a, b});
    }
    sort(points.begin(), points.end(), [](const pair<long long, long long>& p, const pair<long long, long long>& q) {
        return p.first * q.second - p.second * q.first > 0;
    });
    int total = 0;
    long long sx = 0, sy = 0;
    for (auto [a, b] : points) {
        total += sx * b - sy * a;
        sx += a, sy += b;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << totalCloth(x, y) << '\n';
    return 0;
}
