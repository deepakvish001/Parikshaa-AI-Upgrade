#include <bits/stdc++.h>
using namespace std;

int halfOf(long long dx, long long dy) {
    return dy > 0 || (dy == 0 && dx > 0) ? 0 : 1;
}

template <class Test>
int firstTrue(int low, int high, Test test) {
    while (low < high) {
        int mid = (low + high) / 2;
        if (test(mid)) high = mid;
        else low = mid + 1;
    }
    return low;
}

// The posts are anticlockwise. Return {left1, right1, left2, right2, ...}.
vector<int> countSides(vector<long long> x, vector<long long> y, const vector<long long>& ax, const vector<long long>& ay, const vector<long long>& bx, const vector<long long>& by) {
    int n = x.size(), start = 0;
    for (int i = 1; i < n; i++)
        if (y[i] < y[start] || (y[i] == y[start] && x[i] < x[start])) start = i;
    rotate(x.begin(), x.begin() + start, x.end());
    rotate(y.begin(), y.begin() + start, y.end());
    auto firstFrom = [&](long long dx, long long dy) {
        int h = halfOf(dx, dy);
        return firstTrue(0, n, [&](int i) {
            long long ex = x[(i + 1) % n] - x[i], ey = y[(i + 1) % n] - y[i];
            int eh = halfOf(ex, ey);
            return !(eh < h || (eh == h && ex * dy - ey * dx > 0));
        }) % n;
    };
    vector<int> out;
    for (size_t j = 0; j < ax.size(); j++) {
        long long dx = bx[j] - ax[j], dy = by[j] - ay[j], base = dx * ay[j] - dy * ax[j];
        int lowest = firstFrom(dx, dy), highest = firstFrom(-dx, -dy);
        int rise = (highest - lowest + n) % n, fall = n - rise;
        auto up = [&](int t) { int i = (lowest + t) % n; return dx * y[i] - dy * x[i] - base; };
        auto down = [&](int s) { int i = (highest + s) % n; return dx * y[i] - dy * x[i] - base; };
        int left = rise + 1 - firstTrue(0, rise + 1, [&](int t) { return up(t) > 0; });
        left += firstTrue(1, fall, [&](int s) { return down(s) <= 0; }) - 1;
        int right = firstTrue(0, rise + 1, [&](int t) { return up(t) >= 0; });
        right += fall - firstTrue(1, fall, [&](int s) { return down(s) < 0; });
        out.push_back(left);  // viz: path
        out.push_back(right);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> x(n), y(n), ax(q), ay(q), bx(q), by(q);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    for (int i = 0; i < q; i++) cin >> ax[i] >> ay[i] >> bx[i] >> by[i];
    vector<int> out = countSides(x, y, ax, ay, bx, by);
    for (int i = 0; i < q; i++) cout << out[2 * i] << ' ' << out[2 * i + 1] << '\n';
    return 0;
}
