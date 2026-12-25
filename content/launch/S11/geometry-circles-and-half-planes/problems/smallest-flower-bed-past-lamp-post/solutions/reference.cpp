#include <bits/stdc++.h>
using namespace std;

// corners: counter-clockwise; (px, py) is the lamp post. Return the area.
double smallestBed(const vector<pair<long long, long long>>& corners, long long px, long long py) {
    int n = corners.size();
    vector<double> vx(n), vy(n), cr(n), pre(2 * n + 1, 0);
    for (int i = 0; i < n; i++) {
        vx[i] = corners[i].first - px;
        vy[i] = corners[i].second - py;
    }
    for (int i = 0; i < n; i++) cr[i] = vx[i] * vy[(i + 1) % n] - vy[i] * vx[(i + 1) % n];
    for (int i = 0; i < 2 * n; i++) pre[i + 1] = pre[i] + cr[i % n];
    double total = pre[n], best = total;
    int j = 0;
    while (true) {
        int k = (j + 1) % n;
        if (vx[j] * -vy[0] - vy[j] * -vx[0] >= 0 && vx[k] * -vy[0] - vy[k] * -vx[0] < 0) break;
        j++;
    }
    int i = 0;
    double dx = vx[0], dy = vy[0];
    while (i < n) {
        int a = i, b = j % n, a1 = (a + 1) % n, b1 = (b + 1) % n;
        double ex = vx[a1] - vx[a], ey = vy[a1] - vy[a];
        double fx = vx[b1] - vx[b], fy = vy[b1] - vy[b];
        double turn = vx[a1] * -vy[b1] - vy[a1] * -vx[b1];
        double nx = turn >= 0 ? vx[a1] : -vx[b1];
        double ny = turn >= 0 ? vy[a1] : -vy[b1];
        double wx[2] = {dx, 0}, wy[2] = {dy, 0};
        int walls = 1;
        double det = ex * fy - ey * fx;
        if (det != 0) {
            double mx = (-cr[a] * fx - cr[b] * ex) / det;
            double my = (-cr[a] * fy - cr[b] * ey) / det;
            if (dx * my - dy * mx > 0 && mx * ny - my * nx > 0) {
                wx[1] = mx;
                wy[1] = my;
                walls = 2;
            }
        }
        for (int w = 0; w < walls; w++) {
            double t = cr[a] / (wx[w] * ey - wy[w] * ex);
            double s = cr[b] / (wy[w] * fx - wx[w] * fy);
            double first = t * (wx[w] * vy[a1] - wy[w] * vx[a1]);
            double last = -s * (vx[b] * wy[w] - vy[b] * wx[w]);
            double area = first + (pre[j] - pre[i + 1]) + last;
            best = min(best, min(area, total - area));  // viz: wall
        }
        dx = nx;
        dy = ny;
        if (turn >= 0) i++;
        if (turn <= 0) j++;
    }
    return best / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long px, py;
    cin >> n >> px >> py;
    vector<pair<long long, long long>> corners(n);
    for (auto& c : corners) cin >> c.first >> c.second;
    cout << fixed << setprecision(9) << smallestBed(corners, px, py) << '\n';
    return 0;
}
