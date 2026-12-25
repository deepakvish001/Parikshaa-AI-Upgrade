#include <bits/stdc++.h>
using namespace std;

struct Rect {
    long long x1, y1, x2, y2;
};

Rect overlap(const Rect& p, const Rect& q) {
    Rect r = {std::max(p.x1, q.x1), std::max(p.y1, q.y1), std::min(p.x2, q.x2), std::min(p.y2, q.y2)};
    if (r.x2 < r.x1) r.x2 = r.x1;
    if (r.y2 < r.y1) r.y2 = r.y1;
    return r;
}

long long areaOf(const Rect& r) {
    return (int)(r.x2 - r.x1) * (int)(r.y2 - r.y1);
}

// Return the visible mat area of one room.
long long visibleArea(const Rect& a, const Rect& b, const Rect& table) {
    Rect ab = overlap(a, b);
    long long terms[6] = {areaOf(a), areaOf(b), -areaOf(ab), -areaOf(overlap(a, table)), -areaOf(overlap(b, table)),
                          areaOf(overlap(ab, table))};
    long long total = 0;
    for (long long term : terms) {
        total += term;  // viz: term
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        Rect r[3];
        for (auto& p : r) cin >> p.x1 >> p.y1 >> p.x2 >> p.y2;
        cout << visibleArea(r[0], r[1], r[2]) << '\n';
    }
    return 0;
}
