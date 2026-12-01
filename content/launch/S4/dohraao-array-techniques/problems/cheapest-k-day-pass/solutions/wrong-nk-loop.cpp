#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every window is added again from scratch. With n = 2 * 10^5
// and k = 10^5 that is about 10^5 windows of 10^5 nights, 10^10 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> c(n);
    for (auto& x : c) cin >> x;
    long long best = LLONG_MAX;
    int start = 1;
    for (int s = 0; s + k <= n; s++) {
        long long sum = 0;
        for (int j = s; j < s + k; j++) sum += c[j];
        if (sum < best) {
            best = sum;
            start = s + 1;
        }
    }
    cout << best << " " << start << "\n";
    return 0;
}
