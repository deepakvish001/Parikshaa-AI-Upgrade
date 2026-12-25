#include <bits/stdc++.h>
using namespace std;

vector<int> sweepOrder(long long ox, long long oy, long long sx, long long sy, const vector<long long>& x, const vector<long long>& y) {
    struct P {
        int half, id;
        long long dx, dy, far;
    };
    int n = x.size();
    vector<P> v(n);
    for (int i = 0; i < n; i++) {
        long long dx = x[i] - ox, dy = y[i] - oy;
        long long turn = dx * sy - dy * sx;
        int half = (turn > 0 || (turn == 0 && sx * dx + sy * dy > 0)) ? 0 : 1;
        v[i] = {half, i + 1, dx, dy, dx * dx + dy * dy};  // viz: place
    }
    sort(v.begin(), v.end(), [](const P& a, const P& b) {
        if (a.half != b.half) return a.half < b.half;
        long long cross = a.dx * b.dy - a.dy * b.dx;
        if (cross != 0) return cross < 0;
        if (a.far != b.far) return a.far < b.far;
        return a.id < b.id;
    });
    vector<int> out;
    for (const P& p : v) out.push_back(p.id);
    return out;
}

int main() {
    int n;
    long long ox, oy, sx, sy;
    cin >> n >> ox >> oy >> sx >> sy;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    vector<int> out = sweepOrder(ox, oy, sx, sy, x, y);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
