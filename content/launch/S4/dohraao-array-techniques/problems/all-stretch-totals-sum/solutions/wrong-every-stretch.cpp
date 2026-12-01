#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: walks every stretch l..r with a running total, n * (n + 1) / 2
// stretches, about 2 * 10^10 steps when n = 2 * 10^5.
const long long MOD = 1000000007LL;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    long long grand = 0;
    for (int l = 0; l < n; l++) {
        long long run = 0;
        for (int r = l; r < n; r++) {
            run = (run + a[r] % MOD + MOD) % MOD;
            grand = (grand + run) % MOD;
        }
    }
    cout << grand << "\n";
    return 0;
}
