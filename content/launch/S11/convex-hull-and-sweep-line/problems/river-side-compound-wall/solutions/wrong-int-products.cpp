#include <bits/stdc++.h>
using namespace std;

typedef pair<long long, long long> P;

long long turnOf(const P& a, const P& b, const P& c) {
    return (b.first - a.first) * (c.second - a.second) - (b.second - a.second) * (c.first - a.first);
}

vector<P> hullOf(vector<P> pts) {
    sort(pts.begin(), pts.end());
    vector<P> out;
    for (int pass = 0; pass < 2; pass++) {
        size_t base = out.size();
        for (const P& p : pts) {
            while (out.size() >= base + 2 && turnOf(out[out.size() - 2], out.back(), p) <= 0) out.pop_back();
            out.push_back(p);
        }
        out.pop_back();
        reverse(pts.begin(), pts.end());
    }
    return out;
}
double shortestWall(const vector<long long>& xs, const vector<long long>& ys) {
    vector<P> pts;
    for (size_t i = 0; i < xs.size(); i++) pts.push_back({xs[i], ys[i]});
    vector<P> h = hullOf(pts);
    int m = h.size();
    if (m == 2) return hypot((double)(h[1].first - h[0].first), (double)(h[1].second - h[0].second));
    double best = 1e30;
    int front = 1, far = 1, back = 1;
    for (int i = 0; i < m; i++) {
        P a = h[i];
        long long ex = h[(i + 1) % m].first - a.first, ey = h[(i + 1) % m].second - a.second;
        auto along = [&](int k) { return (int)ex * (int)(h[k % m].first - a.first) + (int)ey * (int)(h[k % m].second - a.second); };
        auto high = [&](int k) { return ex * (h[k % m].second - a.second) - ey * (h[k % m].first - a.first); };
        while (along(front + 1) >= along(front)) front++;
        if (i == 0) far = front;
        while (high(far + 1) >= high(far)) far++;
        if (i == 0) back = far;
        while (along(back + 1) <= along(back)) back++;
        double value = (along(front) - along(back) + 2 * high(far)) / hypot((double)ex, (double)ey);
        best = min(best, value);  // viz: side
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> xs(n), ys(n);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    printf("%.9f\n", shortestWall(xs, ys));
    return 0;
}
