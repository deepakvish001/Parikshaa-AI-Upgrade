#include <bits/stdc++.h>
using namespace std;

// Bug: the fields are int. x - hx can be 2 * 10^9 and the distance up to 4 * 10^9, both past 2147483647,
// so the distance wraps around and far points sort as if they were close.
struct Point {
    int x, y, d;
    bool operator<(const Point& o) const {
        if (d != o.d) return d < o.d;
        if (x != o.x) return x < o.x;
        return y < o.y;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int hx, hy, n;
    cin >> hx >> hy >> n;
    vector<Point> pts(n);
    for (auto& p : pts) {
        cin >> p.x >> p.y;
        unsigned dx = (unsigned)p.x - (unsigned)hx, dy = (unsigned)p.y - (unsigned)hy;   // what int arithmetic does
        int ax = (int)dx < 0 ? -(int)dx : (int)dx;
        int ay = (int)dy < 0 ? -(int)dy : (int)dy;
        p.d = (int)((unsigned)ax + (unsigned)ay);
    }
    sort(pts.begin(), pts.end());
    string out;
    for (auto& p : pts) out += to_string(p.x) + ' ' + to_string(p.y) + '\n';
    cout << out;
    return 0;
}
