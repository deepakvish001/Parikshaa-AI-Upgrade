#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: for every split (i from the left, k - i from the right) it adds
// the k picked cards again from scratch. With k = 10^5 that is about 10^10 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    long long best = LLONG_MIN;
    for (int i = 0; i <= k; i++) {
        long long s = 0;
        for (int j = 0; j < i; j++) s += p[j];
        for (int j = n - (k - i); j < n; j++) s += p[j];
        best = max(best, s);
    }
    cout << best << "\n";
    return 0;
}
