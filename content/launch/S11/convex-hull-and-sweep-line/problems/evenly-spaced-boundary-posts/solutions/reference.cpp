#include <bits/stdc++.h>
using namespace std;

typedef pair<long long, long long> P;

long long turnOf(const P& a, const P& b, const P& c) {
    return (b.first - a.first) * (c.second - a.second) - (b.second - a.second) * (c.first - a.first);
}

vector<P> chainOf(const vector<P>& pts) {
    vector<P> out;
    for (const P& p : pts) {
        while (out.size() >= 2 && turnOf(out[out.size() - 2], out.back(), p) < 0) out.pop_back();
        out.push_back(p);
    }
    return out;
}
long long postsToAdd(const vector<long long>& xs, const vector<long long>& ys) {
    vector<P> pts;
    for (size_t i = 0; i < xs.size(); i++) pts.push_back({xs[i], ys[i]});
    sort(pts.begin(), pts.end());
    vector<vector<P>> paths = {chainOf(pts)};
    bool flat = true;
    for (const P& p : pts)
        if (turnOf(pts[0], pts.back(), p) != 0) flat = false;
    if (!flat) paths.push_back(chainOf(vector<P>(pts.rbegin(), pts.rend())));
    long long total = 0;
    for (const vector<P>& path : paths) {
        P start = path[0];
        long long step = 0, inner = 0;
        for (size_t i = 1; i < path.size(); i++) {
            P p = path[i];
            long long full = __gcd(llabs(p.first - start.first), llabs(p.second - start.second));
            step = __gcd(step, full);
            if (i + 1 < path.size() && turnOf(start, p, path[i + 1]) == 0) {
                inner++;
                continue;
            }
            total += full / step - 1 - inner;  // viz: side
            start = p;
            step = 0;
            inner = 0;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> xs(n), ys(n);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    cout << postsToAdd(xs, ys) << '\n';
    return 0;
}
