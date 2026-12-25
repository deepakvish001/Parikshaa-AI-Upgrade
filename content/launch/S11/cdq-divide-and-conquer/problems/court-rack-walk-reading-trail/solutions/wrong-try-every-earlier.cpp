#include <bits/stdc++.h>
using namespace std;

struct Trail {
    const vector<int>&v, &r, &w;
    long long c;
    int k;
    vector<long long> total, low, high;
    vector<int> racks, pos;
    static constexpr long long NONE = -(1LL << 60);
    Trail(const vector<int>& v, const vector<int>& r, const vector<int>& w, int c) : v(v), r(r), w(w), c(c), total(w.begin(), w.end()), racks(r) {
        sort(racks.begin(), racks.end());
        racks.erase(unique(racks.begin(), racks.end()), racks.end());
        k = racks.size() + 1;
        for (int x : r) pos.push_back(lower_bound(racks.begin(), racks.end(), x) - racks.begin() + 1);
        low.assign(k, NONE);
        high.assign(k, NONE);
    }
    void solve(int lo, int hi) {
        if (hi - lo == 1) return;
        int mid = (lo + hi) / 2;
        solve(lo, mid);
        vector<int> left(mid - lo), right(hi - mid);
        iota(left.begin(), left.end(), lo);
        iota(right.begin(), right.end(), mid);
        auto byClaim = [&](int a, int b) { return v[a] < v[b]; };
        sort(left.begin(), left.end(), byClaim);
        sort(right.begin(), right.end(), byClaim);
        size_t p = 0;
        for (int i : right) {
            for (; p < left.size() && v[left[p]] <= v[i]; p++) {
                int j = left[p];
                long long up = total[j] + c * r[j], down = total[j] - c * r[j];
                for (int x = pos[j]; x < k; x += x & -x) low[x] = max(low[x], up);
                for (int x = k - pos[j]; x < k; x += x & -x) high[x] = max(high[x], down);
            }
            long long a = NONE, b = NONE;
            for (int x = pos[i]; x; x &= x - 1) a = max(a, low[x]);
            for (int x = k - pos[i]; x; x &= x - 1) b = max(b, high[x]);
            total[i] = max(total[i], w[i] + max(a - c * r[i], b + c * r[i]));  // viz: file
        }
        for (size_t q = 0; q < p; q++) {
            for (int x = pos[left[q]]; x < k; x += x & -x) low[x] = NONE;
            for (int x = k - pos[left[q]]; x < k; x += x & -x) high[x] = NONE;
        }
        solve(mid, hi);
    }
};

// v, r, w: claim value, rack and marks of each file, in register order.
long long bestTrail(const vector<int>& v, const vector<int>& r, const vector<int>& w, int c) {
    vector<long long> total(v.size());
    long long best = 0;
    for (size_t i = 0; i < v.size(); i++) {
        long long top = 0;
        for (size_t j = 0; j < i; j++)
            if (v[j] <= v[i]) top = max(top, total[j] - (long long)c * abs(r[i] - r[j]));
        total[i] = top + w[i];
        best = max(best, total[i]);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<int> v(n), r(n), w(n);
    for (int i = 0; i < n; i++) cin >> v[i] >> r[i] >> w[i];
    cout << bestTrail(v, r, w, c) << '\n';
    return 0;
}
