#include <bits/stdc++.h>
using namespace std;

struct Search {
    vector<long long> xs, ys;
    long long p = 0, q = 1;

    vector<int> chain(int lo, int hi, int side) {
        vector<int> hull;
        for (int k = lo; k <= hi; k++) {
            while (hull.size() > 1) {
                int i = hull[hull.size() - 2], j = hull.back();
                if (((xs[j] - xs[i]) * (ys[k] - ys[i]) - (ys[j] - ys[i]) * (xs[k] - xs[i])) * side < 0) break;
                hull.pop_back();
            }
            hull.push_back(k);
        }
        return hull;
    }

    void solve(int lo, int hi) {
        if (lo == hi) return;
        int mid = (lo + hi) / 2;
        solve(lo, mid);
        solve(mid + 1, hi);
        vector<int> left = chain(lo, mid, -1), right = chain(mid + 1, hi, 1);  // viz: split
        int i = left.size() - 1, j = 0, end = right.size() - 1;
        while (true) {
            long long y = ys[right[j]] - ys[left[i]];
            if (y > 0) {
                long long x = xs[right[j]] - xs[left[i]];
                if ((__int128)y * y * q > (__int128)p * x) p = y * y, q = x;
            }
            if (i == 0 && j == end) return;
            if (i == 0) {
                j++;
            } else if (j == end) {
                i--;
            } else {
                int r = right[j], s = right[j + 1], l = left[i], m = left[i - 1];
                if ((ys[s] - ys[r]) * (xs[l] - xs[m]) >= (ys[l] - ys[m]) * (xs[s] - xs[r]))
                    j++;
                else
                    i--;
            }
        }
    }
};

// Return {p, q}: the largest score as a fraction in lowest terms.
pair<long long, long long> clearestRun(const vector<int>& a, const vector<int>& v) {
    Search search;
    search.xs = {0};
    search.ys = {0};
    for (size_t i = 0; i < a.size(); i++) {
        search.xs.push_back(search.xs.back() + v[i]);
        search.ys.push_back(search.ys.back() + a[i]);
    }
    search.solve(0, a.size());
    long long g = __gcd(search.p, search.q);
    return {search.p / g, search.q / g};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), v(n);
    for (int& x : a) cin >> x;
    for (int& x : v) cin >> x;
    auto [p, q] = clearestRun(a, v);
    cout << p << ' ' << q << '\n';
    return 0;
}
