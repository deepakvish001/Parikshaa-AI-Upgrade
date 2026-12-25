#include <bits/stdc++.h>
using namespace std;

// desks[i] = {t, d}. Return the smallest number of minutes for m parcels.
long long fastestPacking(int p, int m, const vector<pair<int, int>>& desks) {
    long long low = 1, high = LLONG_MAX;
    for (auto& [t, d] : desks) high = min(high, (long long)t * m + (long long)d * m * (m - 1) / 2);
    vector<int> counts(desks.size());
    while (low < high) {
        long long mid = (low + high) / 2;
        for (size_t i = 0; i < desks.size(); i++) {
            long long t = desks[i].first, d = desks[i].second;
            int a = 0, b = m;
            while (a < b) {
                long long x = (a + b + 1) / 2;
                if (x * t + d * x * (x - 1) / 2 <= mid) a = x;
                else b = x - 1;
            }
            counts[i] = a;
        }
        sort(counts.rbegin(), counts.rend());
        long long total = 0;
        for (int i = 0; i < p; i++) total += counts[i];
        if (total >= m) high = mid;  // viz: try
        else low = mid + 1;  // viz: more
    }
    return (int)low;
}

int main() {
    int n, p, m;
    cin >> n >> p >> m;
    vector<pair<int, int>> desks(n);
    for (auto& [t, d] : desks) cin >> t >> d;
    cout << fastestPacking(p, m, desks) << '\n';
    return 0;
}
