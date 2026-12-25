#include <bits/stdc++.h>
using namespace std;

vector<pair<long long, long long>> normal(const vector<long long>& x, const vector<long long>& y) {
    size_t k = x.size();
    vector<pair<long long, long long>> keep;
    for (size_t i = 0; i < k; i++) {
        size_t h = (i + k - 1) % k, j = (i + 1) % k;
        long long turn = (x[i] - x[h]) * (y[j] - y[h]) - (y[i] - y[h]) * (x[j] - x[h]);
        if (turn != 0) keep.push_back({x[i], y[i]});  // viz: corner
    }
    __int128 area = 0;
    for (size_t i = 0; i < keep.size(); i++) {
        auto p = keep[(i + keep.size() - 1) % keep.size()], q = keep[i];
        area += (__int128)p.first * q.second - (__int128)p.second * q.first;
    }
    if (area < 0) reverse(keep.begin(), keep.end());
    rotate(keep.begin(), min_element(keep.begin(), keep.end()), keep.end());
    return keep;
}

// The two lists of posts. Return true if they describe the same plot.
bool sameLand(const vector<long long>& ax, const vector<long long>& ay, const vector<long long>& bx, const vector<long long>& by) {
    return normal(ax, ay) == normal(bx, by);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n;
    vector<long long> ax(n), ay(n);
    for (int i = 0; i < n; i++) cin >> ax[i] >> ay[i];
    cin >> m;
    vector<long long> bx(m), by(m);
    for (int i = 0; i < m; i++) cin >> bx[i] >> by[i];
    cout << (sameLand(ax, ay, bx, by) ? "YES" : "NO") << '\n';
    return 0;
}
