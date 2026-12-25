#include <bits/stdc++.h>
using namespace std;

// grooves[i] is {x, y, r}. Return the length, or -1.
double shortestWalk(const vector<array<int, 3>>& grooves) {
    const double PI = acos(-1.0);
    int n = grooves.size();
    if (n == 1) return 0;
    vector<vector<pair<double, int>>> on(n);
    on[0].push_back({0.0, 0});
    on[n - 1].push_back({0.0, 1});
    int nodes = 2;
    for (int i = 0; i < n; i++) {
        long long x = grooves[i][0], y = grooves[i][1], r = grooves[i][2];
        for (int j = i + 1; j < n; j++) {
            long long dx = grooves[j][0] - x, dy = grooves[j][1] - y, s = grooves[j][2];
            long long dd = dx * dx + dy * dy;
            if (dd == 0 || dd < (r - s) * (r - s) || dd > (r + s) * (r + s)) continue;
            long long along = dd + r * r - s * s;
            double height = sqrt((double)(4 * dd * r * r - along * along));
            for (double side : {height, -height}) {
                // the point seen from the first centre, scaled by 2 * dd
                double px = (double)(along * dx) - side * dy;
                double py = (double)(along * dy) + side * dx;
                on[i].push_back({atan2(py, px), nodes});
                on[j].push_back({atan2(py - 2.0 * dd * dy, px - 2.0 * dd * dx), nodes});
                nodes++;
            }
        }
    }
    vector<vector<pair<int, double>>> edges(nodes);
    for (int i = 0; i < n; i++) {
        auto& ring = on[i];
        sort(ring.begin(), ring.end());
        int m = ring.size();
        for (int k = 0; k < m; k++) {
            auto [a, p] = ring[(k + m - 1) % m];
            auto [b, q] = ring[k];
            double turn = b - a;
            if (turn < 0) turn += 2 * PI;
            double w = grooves[i][2] * turn;
            edges[p].push_back({q, w});
            edges[q].push_back({p, w});
        }
    }
    vector<double> dist(nodes, 1e18);
    dist[0] = 0;
    vector<char> used(nodes, 0);
    while (true) {
        int p = -1;
        for (int q = 0; q < nodes; q++)
            if (!used[q] && dist[q] < 1e18 && (p < 0 || dist[q] < dist[p])) p = q;
        if (p < 0) return -1;
        if (p == 1) return dist[p];
        used[p] = 1;
        for (auto [q, w] : edges[p])
            if (dist[p] + w < dist[q]) dist[q] = dist[p] + w;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> grooves(n);
    for (auto& g : grooves) cin >> g[0] >> g[1] >> g[2];
    double answer = shortestWalk(grooves);
    if (answer < 0) cout << -1 << '\n';
    else cout << fixed << setprecision(9) << answer << '\n';
    return 0;
}
