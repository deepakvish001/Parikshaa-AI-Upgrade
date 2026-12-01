#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: for every start it multiplies forward until the product
// reaches K. With 10^5 cards of 1 the product never grows, so every start walks to the end:
// about n^2 / 2 = 5 * 10^9 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long K;
    cin >> n >> K;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long total = 0;
    for (int l = 0; l < n; l++) {
        long long prod = 1;
        for (int r = l; r < n; r++) {
            prod *= a[r];
            if (prod >= K) break;
            total++;
        }
    }
    cout << total << "\n";
    return 0;
}
