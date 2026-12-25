#include <bits/stdc++.h>
using namespace std;

struct Band {
    vector<long long> low, high;
};

static long long oneWay(const Band& d) {
    vector<long long> ends = d.high;
    sort(ends.begin(), ends.end());
    long long total = 0;
    for (long long v : d.low) total += lower_bound(ends.begin(), ends.end(), v) - ends.begin();
    return total;
}

static long long twoWays(const Band& first, const Band& second) {
    int n = first.low.size();
    vector<long long> keys = second.high;
    sort(keys.begin(), keys.end());
    vector<pair<long long, long long>> byEnd(n), byStart(n);
    for (int i = 0; i < n; i++) {
        byEnd[i] = {first.high[i], second.high[i]};
        byStart[i] = {first.low[i], second.low[i]};
    }
    sort(byEnd.begin(), byEnd.end());
    sort(byStart.begin(), byStart.end());
    vector<int> tree(n + 1, 0);
    long long total = 0;
    int at = 0;
    for (auto [start, other] : byStart) {
        while (at < n && byEnd[at].first < start) {
            for (int i = lower_bound(keys.begin(), keys.end(), byEnd[at].second) - keys.begin() + 1; i <= n; i += i & -i) tree[i]++;
            at++;
        }
        for (int i = lower_bound(keys.begin(), keys.end(), other) - keys.begin(); i > 0; i &= i - 1) total += tree[i];
    }
    return total;
}

long long sharingPairs(const vector<long long>& a, const vector<long long>& b, const vector<long long>& r) {
    long long n = a.size();
    auto band = [&](long long ka, long long kb) {
        Band d;
        for (int i = 0; i < n; i++) {
            long long v = ka * a[i] + kb * b[i];
            d.low.push_back(v - r[i]);
            d.high.push_back(v + r[i]);
        }
        return d;
    };
    Band east = band(1, 0), north = band(0, 1), diagonal = band(1, 1), west = band(-1, 0);
    long long apart = 0;
    for (const Band* d : {&east, &diagonal, &north}) apart += oneWay(*d);  // viz: one
    apart -= twoWays(east, diagonal);  // viz: two
    apart -= twoWays(diagonal, north);
    apart -= twoWays(north, west);
    return (int)n * ((int)n - 1) / 2 - apart;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), b(n), r(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i] >> r[i];
    cout << sharingPairs(a, b, r) << '\n';
    return 0;
}
