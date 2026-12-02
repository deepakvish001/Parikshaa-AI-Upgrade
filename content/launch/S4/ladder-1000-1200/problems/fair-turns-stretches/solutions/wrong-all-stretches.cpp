#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: tries every stretch l..r with a running balance. That is
// n * (n + 1) / 2 stretches, about 2 * 10^10 for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> w(n + 1);
    for (int i = 1; i <= n; i++) cin >> w[i];
    long long ans = 0;
    for (int l = 1; l <= n; l++) {
        long long bal = 0;
        for (int r = l; r <= n; r++) {
            bal += (r % 2 == 1) ? w[r] : -w[r];
            if (bal == 0) ans++;
        }
    }
    cout << ans << "\n";
    return 0;
}
