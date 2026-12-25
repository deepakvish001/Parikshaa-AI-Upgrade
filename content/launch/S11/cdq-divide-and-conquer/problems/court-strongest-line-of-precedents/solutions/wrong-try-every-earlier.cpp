#include <bits/stdc++.h>
using namespace std;

// A Li Chao tree over the sorted lengths x: it keeps the highest line at every point.
struct Lines {
    vector<long long> x, slope, height;
    int size = 1;
    Lines(vector<long long> points) : x(points) {
        while (size < (int)x.size()) size *= 2;
        x.resize(size, x.back());
        slope.assign(2 * size, 0);
        height.assign(2 * size, -(1LL << 60));
    }
    void add(long long m, long long c) {
        for (int node = 1, begin = 0, half = size / 2;; half /= 2) {
            long long mid = x[begin + half];
            if (m * mid + c > slope[node] * mid + height[node]) {
                swap(m, slope[node]);
                swap(c, height[node]);
            }
            if (!half) return;
            if (m > slope[node]) node = 2 * node + 1, begin += half;
            else node = 2 * node;
        }
    }
    long long best(long long at) const {
        int place = lower_bound(x.begin(), x.end(), at) - x.begin();
        long long top = 0;
        for (int node = size + place; node; node /= 2) top = max(top, slope[node] * at + height[node]);
        return top;
    }
};

struct Chain {
    const vector<int>&a, &s, &t, &w;
    vector<long long> total;
    void solve(int lo, int hi) {
        if (hi - lo == 1) return;
        int mid = (lo + hi) / 2;
        solve(lo, mid);
        vector<int> left(mid - lo), right(hi - mid);
        iota(left.begin(), left.end(), lo);
        iota(right.begin(), right.end(), mid);
        auto byLevel = [&](int i, int j) { return a[i] < a[j]; };
        sort(left.begin(), left.end(), byLevel);
        sort(right.begin(), right.end(), byLevel);
        vector<long long> points(t.begin() + mid, t.begin() + hi);
        sort(points.begin(), points.end());
        Lines lines(points);
        size_t p = 0;
        for (int i : right) {
            for (; p < left.size() && a[left[p]] <= a[i]; p++) lines.add(s[left[p]], total[left[p]]);
            total[i] = max(total[i], w[i] + lines.best(t[i]));  // viz: judge
        }
        solve(mid, hi);
    }
};
// a, s, t, w: level, authority, length and own value of each judgment, in date order.
long long strongestLine(const vector<int>& a, const vector<int>& s, const vector<int>& t, const vector<int>& w) {
    vector<long long> total(a.size());
    for (size_t i = 0; i < a.size(); i++) {
        long long gain = 0;
        for (size_t j = 0; j < i; j++)
            if (a[j] <= a[i]) gain = max(gain, total[j] + (long long)s[j] * t[i]);
        total[i] = w[i] + gain;
    }
    return *max_element(total.begin(), total.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), s(n), t(n), w(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> s[i] >> t[i] >> w[i];
    cout << strongestLine(a, s, t, w) << '\n';
    return 0;
}
