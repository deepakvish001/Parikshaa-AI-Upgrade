#include <bits/stdc++.h>
using namespace std;

// printers holds {t, c, r}. Return the smallest minute with m gears.
long long earliestMinute(const vector<array<long long, 3>>& printers, int k, long long m) {
    int n = printers.size();
    long long low = 0, high = LLONG_MAX;
    for (auto& [t, c, r] : printers) high = min(high, (m + c - 1) / c * (c * t + r));
    vector<long long> made(n);
    while (high - low > 1) {
        long long mid = (low + high) / 2;
        for (int i = 0; i < n; i++) {
            auto [t, c, r] = printers[i];
            long long length = c * t + r;
            made[i] = min(m, mid / length * c + min(c, mid % length / t));
        }
        nth_element(made.begin(), made.begin() + (k - 1), made.end(), greater<long long>());
        long long total = accumulate(made.begin(), made.begin() + k, 0LL);  // viz: check
        if (total >= m) high = mid;
        else low = mid;
    }
    return high;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long m;
    cin >> n >> k >> m;
    vector<array<long long, 3>> printers(n);
    for (auto& p : printers) cin >> p[0] >> p[1] >> p[2];
    cout << earliestMinute(printers, k, m) << '\n';
    return 0;
}
