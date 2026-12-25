#include <bits/stdc++.h>
using namespace std;

// Robot i: a[i] minutes a parcel, rests r[i] after every k[i] parcels. Return the smallest minutes.
long long fastestFinish(int n, int s, long long m, const vector<long long>& a, const vector<long long>& k, const vector<long long>& r) {
    long long low = 1, high = m * a[0] + (m - 1) / k[0] * r[0];
    vector<long long> made(n);
    while (low < high) {
        long long mid = low + (high - low) / 2;
        for (int i = 0; i < n; i++) {
            long long block = k[i] * a[i] + r[i];
            long long count = mid / block * k[i] + min(k[i], mid % block / a[i]);
            made[i] = min(count, m);
        }
        nth_element(made.begin(), made.begin() + (s - 1), made.end(), greater<long long>());
        long long total = 0;
        for (int i = 0; i < s; i++) total += made[i];
        if (total >= m) high = mid;  // viz: check
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s;
    long long m;
    cin >> n >> s >> m;
    vector<long long> a(n), k(n), r(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> k[i] >> r[i];
    cout << fastestFinish(n, s, m, a, k, r) << '\n';
    return 0;
}
