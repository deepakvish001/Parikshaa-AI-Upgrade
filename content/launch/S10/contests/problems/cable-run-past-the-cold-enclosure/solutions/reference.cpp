#include <bits/stdc++.h>
using namespace std;

struct P {
    long long x, y;
};
static int halfOf(long long x, long long y) { return (y > 0 || (y == 0 && x > 0)) ? 0 : 1; }
static bool before(P a, P b) {
    int ha = halfOf(a.x, a.y), hb = halfOf(b.x, b.y);
    return ha != hb ? ha < hb : a.x * b.y - a.y * b.x > 0;
}

// corners counter-clockwise; a run is {x1, y1, x2, y2}. Return 1 or 0 for every run.
vector<int> cableHits(const vector<pair<int, int>>& corners, const vector<array<int, 4>>& runs) {
    int n = corners.size();
    vector<P> edge(n), order(n);
    for (int i = 0; i < n; i++)
        edge[i] = {corners[(i + 1) % n].first - corners[i].first, corners[(i + 1) % n].second - corners[i].second};
    int base = 0;
    for (int i = 1; i < n; i++)
        if (before(edge[i], edge[base])) base = i;
    for (int i = 0; i < n; i++) order[i] = edge[(base + i) % n];
    auto extreme = [&](long long nx, long long ny) {
        P t{-ny, nx};
        int at = lower_bound(order.begin(), order.end(), t, before) - order.begin();
        return (base + at) % n;
    };
    vector<int> answers;
    for (const auto& run : runs) {
        long long px = run[0], py = run[1], qx = run[2], qy = run[3];
        long long dx = qx - px, dy = qy - py;
        int top = extreme(-dy, dx), bottom = extreme(dy, -dx);
        auto side = [&](int i) {
            const auto& c = corners[(i % n + n) % n];
            return dx * (c.second - py) - dy * (c.first - px);
        };
        int hit = 1;
        if (side(top) < 0 || side(bottom) > 0) {
            hit = 0;  // viz: apart
        } else {
            for (int turn = 0; turn < 2; turn++) {
                int start = turn ? top : bottom, stop = turn ? bottom : top, sign = turn ? -1 : 1;
                int lo = 0, hi = (stop - start + n) % n;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (sign * side(start + mid) < 0) lo = mid + 1;
                    else hi = mid;
                }
                int k = start + lo;
                for (int j = k - 2; j < k + 2; j++) {
                    auto a = corners[(j + n) % n];
                    auto b = corners[(j + 1 + n) % n];
                    long long ex = b.first - a.first, ey = b.second - a.second;
                    if (ex * (py - a.second) - ey * (px - a.first) < 0 && ex * (qy - a.second) - ey * (qx - a.first) < 0)
                        hit = 0;
                }
            }
        }
        answers.push_back(hit);  // viz: done
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> corners(n);
    for (auto& c : corners) cin >> c.first >> c.second;
    vector<array<int, 4>> runs(q);
    for (auto& r : runs) cin >> r[0] >> r[1] >> r[2] >> r[3];
    for (int hit : cableHits(corners, runs)) cout << (hit ? "YES" : "NO") << '\n';
    return 0;
}
