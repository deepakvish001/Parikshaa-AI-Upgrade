#include <bits/stdc++.h>
using namespace std;

typedef pair<long long, long long> Pt;
static vector<Pt> chainOf(const vector<Pt>& points, int sign) {
    vector<Pt> best, hull;
    for (const Pt& p : points) {
        if (best.empty() || best.back().first != p.first) best.push_back(p);
        else if (sign * p.second < sign * best.back().second) best.back() = p;
    }
    for (const Pt& p : best) {
        while (hull.size() > 1) {
            Pt a = hull[hull.size() - 2], c = hull.back();
            long long turn = (c.first - a.first) * (p.second - a.second) - (c.second - a.second) * (p.first - a.first);
            if (sign * turn > 0) break;
            hull.pop_back();
        }
        hull.push_back(p);
    }
    return hull;
}
static Pt cutAt(const vector<Pt>& hull, long long s) {
    int i = upper_bound(hull.begin(), hull.end(), Pt(s, LLONG_MAX)) - hull.begin();
    i = min(i, (int)hull.size() - 1) - 1;
    long long a = hull[i].first, b = hull[i].second, c = hull[i + 1].first, d = hull[i + 1].second;
    return Pt(b * (c - a) + (d - b) * (s - a), c - a);
}
static long long floorDiv(long long a, long long b) {
    return a / b - (a % b != 0 && a < 0);
}
// cloud: corners counter-clockwise. Return the first wet minute of each lamp, or -1.
vector<long long> firstWet(const vector<pair<long long, long long>>& cloud, long long vx, long long vy, const vector<pair<long long, long long>>& lamps) {
    vector<Pt> points;
    for (auto [x, y] : cloud) points.push_back(Pt(vx * y - vy * x, vx * x + vy * y));
    sort(points.begin(), points.end());
    vector<Pt> low = chainOf(points, 1), high = chainOf(points, -1);
    long long speed = vx * vx + vy * vy;
    vector<long long> answers;
    for (auto [x, y] : lamps) {
        long long s = vx * y - vy * x, u = vx * x + vy * y;
        long long answer = -1;
        if (low.front().first <= s && s <= low.back().first) {
            Pt bottom = cutAt(low, s), top = cutAt(high, s);
            long long first = max(0LL, -floorDiv(top.first - u * top.second, speed * top.second));
            long long last = floorDiv(u * bottom.second - bottom.first, speed * bottom.second);
            if (first <= last) answer = first;
        }
        answers.push_back(answer);  // viz: lamp
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long vx, vy;
    cin >> n >> q >> vx >> vy;
    vector<pair<long long, long long>> cloud(n), lamps(q);
    for (auto& p : cloud) cin >> p.first >> p.second;
    for (auto& p : lamps) cin >> p.first >> p.second;
    for (long long answer : firstWet(cloud, vx, vy, lamps)) cout << answer << '\n';
    return 0;
}
