#include <bits/stdc++.h>
using namespace std;

// harbours holds {x, y, f, own}. Return the area that goes to our harbours.
double coopArea(int W, int H, const vector<array<int, 4>>& harbours) {
    double total = 0;
    int n = harbours.size();
    for (int i = 0; i < n; i++) {
        long long x = harbours[i][0], y = harbours[i][1], f = harbours[i][2];
        if (!harbours[i][3]) continue;
        vector<pair<double, double>> shape = {{0, 0}, {W, 0}, {W, H}, {0, H}};
        for (int j = 0; j < n && !shape.empty(); j++) {
            if (j == i) continue;
            long long u = harbours[j][0], v = harbours[j][1], g = harbours[j][2];
            double a = 2 * (u - x), b = 2 * (v - y);
            double c = u * u + v * v + g - x * x - y * y - f;
            vector<pair<double, double>> kept;
            int m = shape.size();
            for (int k = 0; k < m; k++) {
                auto p = shape[k], r = shape[(k + 1) % m];
                double s = a * p.first + b * p.second - c;
                double t = a * r.first + b * r.second - c;
                if (s <= 0) kept.push_back(p);
                if (s * t < 0) {
                    double z = s / (s - t);
                    kept.push_back({p.first + (r.first - p.first) * z, p.second + (r.second - p.second) * z});
                }
            }
            shape = kept;  // viz: cut
        }
        double area = 0;
        int m = shape.size();
        for (int k = 0; k < m; k++) {
            auto p = shape[k], r = shape[(k + 1) % m];
            area += p.first * r.second - r.first * p.second;
        }
        total += fabs(area) / 2;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int W, H, n;
    cin >> W >> H >> n;
    vector<array<int, 4>> harbours(n);
    for (auto& h : harbours) cin >> h[0] >> h[1] >> h[2] >> h[3];
    cout << fixed << setprecision(9) << coopArea(W, H, harbours) << '\n';
    return 0;
}
