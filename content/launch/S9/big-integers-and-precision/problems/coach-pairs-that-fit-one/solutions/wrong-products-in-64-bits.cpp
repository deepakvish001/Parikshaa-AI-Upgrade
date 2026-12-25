#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs whose fractions a[i]/b[i] add up to at most 1.
long long countPairs(const vector<long long>& a, const vector<long long>& b) {
    int n = a.size();
    vector<pair<long long, long long>> coach(n);
    for (int i = 0; i < n; i++) coach[i] = {a[i], b[i]};
    sort(coach.begin(), coach.end(), [](const pair<long long, long long>& x, const pair<long long, long long>& y) {  // viz: order
        return (__int128)x.first * y.second < (__int128)y.first * x.second;
    });
    int low = 0, high = n - 1;
    long long total = 0;
    while (low < high) {
        long long p = coach[low].first, q = coach[low].second;
        long long r = coach[high].first, s = coach[high].second;
        if ((long long)((unsigned long long)p * s) <= (long long)((unsigned long long)(s - r) * q)) {
            total += high - low;  // viz: fits
            low++;
        } else {
            high--;  // viz: full
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << countPairs(a, b) << '\n';
    return 0;
}
