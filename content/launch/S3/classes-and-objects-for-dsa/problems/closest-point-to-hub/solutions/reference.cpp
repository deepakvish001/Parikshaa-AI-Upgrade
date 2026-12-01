#include <bits/stdc++.h>
using namespace std;

// One delivery point. d is the Manhattan distance to the hub, worked out once in the constructor.
// operator< says when this point comes BEFORE another: smaller d, then smaller x, then smaller y.
struct Point {
    long long x, y, d;

    Point(long long x, long long y, long long hx, long long hy)
        : x(x), y(y), d(llabs(x - hx) + llabs(y - hy)) {}

    bool operator<(const Point& o) const {
        if (d != o.d) return d < o.d;
        if (x != o.x) return x < o.x;
        return y < o.y;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long hx, hy;
    int n;
    cin >> hx >> hy >> n;
    vector<Point> pts;
    pts.reserve(n);
    for (int i = 0; i < n; i++) {
        long long x, y;
        cin >> x >> y;
        pts.emplace_back(x, y, hx, hy);       // viz: make
    }
    sort(pts.begin(), pts.end());             // uses Point::operator<; moves whole structs around
    size_t count = pts.size();                // viz: sorted
    (void)count;
    string out;
    for (const Point& p : pts) {
        out += to_string(p.x) + ' ' + to_string(p.y) + '\n';   // viz: emit
    }
    cout << out;
    return 0;
}
