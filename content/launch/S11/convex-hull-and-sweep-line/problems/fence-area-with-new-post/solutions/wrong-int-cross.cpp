#include <bits/stdc++.h>
using namespace std;

vector<long long> grownAreas(const vector<long long>& xs, const vector<long long>& ys, const vector<long long>& px, const vector<long long>& py) {
    int n = xs.size();
    vector<long long> vx(n), vy(n), pref(n + 1, 0), result;
    for (int j = 0; j < n; j++) {
        vx[j] = xs[j] - xs[0];
        vy[j] = ys[j] - ys[0];
    }
    for (int j = 0; j < n; j++) {
        int k = (j + 1) % n;
        pref[j + 1] = pref[j] + vx[j] * vy[k] - vy[j] * vx[k];
    }
    long long total = pref[n];
    auto wedge = [&](long long x, long long y) {
        int lo = 1, hi = n - 1;
        while (hi - lo > 1) {
            int mid = (lo + hi) / 2;
            if (vx[mid] * y - vy[mid] * x >= 0) lo = mid;
            else hi = mid;
        }
        return lo;
    };
    for (size_t w = 0; w < px.size(); w++) {
        long long x = px[w] - xs[0], y = py[w] - ys[0];
        auto seen = [&](int j) {
            j = (j % n + n) % n;
            int k = (j + 1) % n;
            return (int)(vx[k] - vx[j]) * (int)(y - vy[j]) - (int)(vy[k] - vy[j]) * (int)(x - vx[j]) < 0;
        };
        bool first = vx[1] * y - vy[1] * x < 0;
        bool last = vx[n - 1] * y - vy[n - 1] * x > 0;
        int a, b;
        if (first && last) {
            a = 0;
            b = wedge(-x, -y);
        } else if (first) {
            a = 0;
            b = n - 1;
        } else if (last) {
            a = n - 1;
            b = 0;
        } else {
            a = wedge(x, y);
            b = 0;
            if (!seen(a)) {
                result.push_back(total);
                continue;
            }
        }
        int lo = 1, hi = (b - a + n) % n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (seen(a + mid)) lo = mid + 1;
            else hi = mid;
        }
        int end = (a + lo) % n;
        lo = 1;
        hi = (a - b + n) % n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (seen(a - mid)) lo = mid + 1;
            else hi = mid;
        }
        int start = (a - lo + 1 + n) % n;
        long long chain = pref[end] - pref[start] + (end < start ? total : 0);
        long long cross = x * (vy[start] - vy[end]) - y * (vx[start] - vx[end]);
        result.push_back(total - chain - cross);  // viz: place
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> xs(n), ys(n), px(q), py(q);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    for (int i = 0; i < q; i++) cin >> px[i] >> py[i];
    for (long long value : grownAreas(xs, ys, px, py)) cout << value << '\n';
    return 0;
}
