#include <bits/stdc++.h>
using namespace std;

struct Point {
    long long x, y;
};

struct Hulls {
    int n;
    vector<Point> pool;
    vector<int> off[2], len[2];

    Hulls(const vector<pair<long long, long long>>& lamps) : n(lamps.size()) {
        for (int s = 0; s < 2; s++) off[s].assign(2 * n, 0), len[s].assign(2 * n, 0);
        pool.reserve(40 * n);
        for (int i = 2 * n - 1; i >= 1; i--) {
            for (int s = 0; s < 2; s++) {
                off[s][i] = pool.size();
                if (i >= n) {
                    pool.push_back({lamps[i - n].first, lamps[i - n].second});
                    len[s][i] = 1;
                    continue;
                }
                int a = off[s][2 * i], ae = a + len[s][2 * i], b = off[s][2 * i + 1], be = b + len[s][2 * i + 1];
                long long sign = s == 0 ? -1 : 1;
                int start = off[s][i];
                while (a < ae || b < be) {
                    bool left = b >= be || (a < ae && (pool[a].x < pool[b].x || (pool[a].x == pool[b].x && pool[a].y <= pool[b].y)));
                    Point p = left ? pool[a++] : pool[b++];
                    if ((int)pool.size() > start && pool.back().x == p.x && pool.back().y == p.y) continue;
                    while ((int)pool.size() - start > 1) {
                        Point o = pool[pool.size() - 2], q = pool.back();
                        if (sign * ((q.x - o.x) * (p.y - o.y) - (q.y - o.y) * (p.x - o.x)) > 0) break;
                        pool.pop_back();
                    }
                    pool.push_back(p);
                }
                len[s][i] = pool.size() - start;
            }
        }
    }

    // the point p of these nodes with the smallest vx * p.x + vy * p.y
    Point support(const vector<int>& nodes, long long vx, long long vy) const {
        long long ux = -vx, uy = -vy, best = LLONG_MAX;
        Point found{0, 0};
        for (int node : nodes) {
            int s = uy >= 0 ? 0 : 1;
            const Point* p = pool.data() + off[s][node];
            int lo = 0, hi = len[s][node] - 1;
            if (uy == 0) {
                lo = ux > 0 ? hi : 0;
            } else {
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (ux * (p[mid + 1].x - p[mid].x) + uy * (p[mid + 1].y - p[mid].y) > 0) lo = mid + 1;
                    else hi = mid;
                }
            }
            long long value = vx * p[lo].x + vy * p[lo].y;
            if (value < best) best = value, found = p[lo];
        }
        return found;
    }
};

double gapTo(Point a, Point b) {
    long long dx = b.x - a.x, dy = b.y - a.y, length = dx * dx + dy * dy, t = -(a.x * dx + a.y * dy);
    if (t <= 0) return (double)(a.x * a.x + a.y * a.y);
    if (t >= length) return (double)(b.x * b.x + b.y * b.y);
    double c = (double)(a.x * b.y - a.y * b.x);
    return c * c / (double)length;
}

double closestDistance(const Hulls& hulls, const vector<int>& nodes, Point a) {
    Point b{0, 0};
    bool two = false;
    while (true) {
        if (!two) {
            if (a.x == 0 && a.y == 0) return 0;
            Point w = hulls.support(nodes, a.x, a.y);  // viz: corner
            if (w.x * a.x + w.y * a.y >= a.x * a.x + a.y * a.y) return hypot((double)a.x, (double)a.y);
            b = w, two = true;
            continue;
        }
        long long dx = b.x - a.x, dy = b.y - a.y, length = dx * dx + dy * dy, t = -(a.x * dx + a.y * dy);
        if (t <= 0) {
            two = false;
            continue;
        }
        if (t >= length) {
            a = b, two = false;
            continue;
        }
        long long turn = a.x * b.y - a.y * b.x;
        if (turn == 0) return 0;
        long long nx = turn > 0 ? dy : -dy, ny = turn > 0 ? -dx : dx, height = llabs(turn);
        Point w = hulls.support(nodes, nx, ny);  // viz: edge
        if (nx * w.x + ny * w.y >= height) return (double)height / sqrt((double)length);
        long long bw = b.x * w.y - b.y * w.x, wa = w.x * a.y - w.y * a.x;
        if ((turn > 0 && bw >= 0 && wa >= 0) || (turn < 0 && bw <= 0 && wa <= 0)) return 0;
        if (gapTo(a, w) <= gapTo(b, w)) b = w;
        else a = b, b = w;
    }
}

// lamps: points; nights: pairs (l, r), 1-indexed. Return one distance for each night.
vector<double> farthestSpots(const vector<pair<long long, long long>>& lamps, const vector<pair<int, int>>& nights) {
    Hulls hulls(lamps);
    int n = lamps.size();
    vector<double> answers;
    vector<int> nodes;
    for (auto [l, r] : nights) {
        nodes.clear();
        for (int lo = l - 1 + n, hi = r + n; lo < hi; lo >>= 1, hi >>= 1) {
            if (lo & 1) nodes.push_back(lo++);
            if (hi & 1) nodes.push_back(--hi);
        }
        Point start{lamps[l - 1].first, lamps[l - 1].second};
        auto value = [&](double angle) {
            long long ux = llround(cos(angle) * 1e9), uy = llround(sin(angle) * 1e9);
            Point p = hulls.support(nodes, ux, uy);
            return (double)(ux * p.x + uy * p.y) / hypot((double)ux, (double)uy);
        };
        double low = -acos(-1.0), high = acos(-1.0);
        for (int step = 0; step < 90; step++) {
            double a = low + (high - low) / 3, c = high - (high - low) / 3;
            if (value(a) < value(c)) low = a;
            else high = c;
        }
        answers.push_back(2 * max(0.0, value(low)));
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<long long, long long>> lamps(n);
    for (auto& p : lamps) cin >> p.first >> p.second;
    vector<pair<int, int>> nights(q);
    for (auto& p : nights) cin >> p.first >> p.second;
    for (double d : farthestSpots(lamps, nights)) printf("%.9f\n", d);
    return 0;
}
