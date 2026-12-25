#include <bits/stdc++.h>
using namespace std;

// Pins are {x, y}, from index 0. Return three pin numbers from 1.
array<int, 3> threePins(const vector<pair<int, int>>& pins, int k) {
    int n = pins.size(), a = 0, b = -1;
    for (int i = 1; i < n; i++) {
        if (make_pair(pins[i].second, pins[i].first) < make_pair(pins[a].second, pins[a].first)) a = i;
    }
    auto turn = [&](int p, int q, int r) {  // positive when p, q, r turn left
        long long ux = pins[q].first - pins[p].first, uy = pins[q].second - pins[p].second;
        long long vx = pins[r].first - pins[p].first, vy = pins[r].second - pins[p].second;
        return ux * vy - uy * vx;
    };
    for (int i = 0; i < n; i++) {
        if (i != a && (b < 0 || turn(a, b, i) < 0)) b = i;
    }
    // the cotangent of the angle a-i-b: a wider angle gives a smaller number
    vector<pair<double, int>> order;
    for (int i = 0; i < n; i++) {
        if (i == a || i == b) continue;
        long long ax = pins[a].first - pins[i].first, ay = pins[a].second - pins[i].second;
        long long bx = pins[b].first - pins[i].first, by = pins[b].second - pins[i].second;
        order.push_back({(double)(ax * bx + ay * by) / (double)(ax * by - ay * bx), i});  // viz: angle
    }
    auto rel = [&](int i) {
        return make_pair((long long)(pins[i].first - pins[a].first), (long long)(pins[i].second - pins[a].second));
    };
    for (auto [mine, i] : order) {
        auto [bx, by] = rel(b);
        auto [qx, qy] = rel(i);
        long long d = bx * qy - by * qx, b2 = bx * bx + by * by, q2 = qx * qx + qy * qy;
        long long ex = b2 * qy - q2 * by, ey = q2 * bx - b2 * qx;
        int inside = 0, outside = 0;
        for (int j = 0; j < n; j++) {
            auto [px, py] = rel(j);
            long long f = (px * px + py * py) * d - px * ex - py * ey;
            inside += f < 0;
            outside += f > 0;
        }
        if (inside <= k && outside <= n - 3 - k) return {a + 1, b + 1, i + 1};
    }
    nth_element(order.begin(), order.begin() + k, order.end());
    return {a + 1, b + 1, order[k].second + 1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<pair<int, int>> pins(n);
    for (auto& [x, y] : pins) cin >> x >> y;
    auto [p, q, r] = threePins(pins, k);
    cout << p << ' ' << q << ' ' << r << '\n';
    return 0;
}
