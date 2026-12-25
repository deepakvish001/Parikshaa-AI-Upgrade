#include <bits/stdc++.h>
using namespace std;

// Return the smallest hour by which all parcels can be delivered, or -1.
long long earliestHour(int m, const vector<long long>& s, const vector<long long>& a, const vector<int>& p) {
    vector<long long> need(1 << m, 0), trips(1 << m, 0);
    for (int mask : p) {
        if (mask == 0) return -1;
        need[mask]++;
    }
    for (int j = 0; j < m; j++)
        for (int group = 0; group < (1 << m); group++)
            if (group >> j & 1) need[group] += need[group ^ (1 << j)];
    long long low = 0;
    long long high = *max_element(a.begin(), a.end()) + (long long)p.size() * *max_element(s.begin(), s.end());
    while (low < high) {
        long long mid = (low + high) / 2;
        for (int j = 0; j < m; j++) {
            long long own = mid > a[j] ? (mid - a[j]) / s[j] : 0;
            for (int group = 0; group < (1 << j); group++) trips[group | (1 << j)] = trips[group] + own;
        }
        bool fits = true;
        for (int group = 0; group < (1 << m) && fits; group++)
            if (__builtin_popcount(group) <= 1 || group == (1 << m) - 1) fits = trips[group] >= need[group];
        if (fits) high = mid;  // viz: check
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> s(m), a(m);
    for (int j = 0; j < m; j++) cin >> s[j] >> a[j];
    vector<int> p(n);
    for (int& x : p) cin >> x;
    cout << earliestHour(m, s, a, p) << '\n';
    return 0;
}
