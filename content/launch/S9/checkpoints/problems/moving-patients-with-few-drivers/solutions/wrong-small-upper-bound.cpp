#include <bits/stdc++.h>
using namespace std;

// Return the smallest number of minutes in which p patients can be moved.
long long fewestMinutes(int m, long long p, const vector<int>& c, const vector<int>& t) {
    int n = c.size();
    long long low = 1, high = min(1000000000LL, p * *min_element(t.begin(), t.end()));
    vector<long long> gains(n);
    while (low < high) {
        long long mid = low + (high - low) / 2;
        for (int i = 0; i < n; i++) gains[i] = min(p, c[i] * (mid / t[i]));
        nth_element(gains.begin(), gains.begin() + (m - 1), gains.end(), greater<long long>());
        long long moved = 0;
        for (int i = 0; i < m; i++) moved += gains[i];  // viz: try
        if (moved >= p) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long p;
    cin >> n >> m >> p;
    vector<int> c(n), t(n);
    for (int i = 0; i < n; i++) cin >> c[i] >> t[i];
    cout << fewestMinutes(m, p, c, t) << '\n';
    return 0;
}
