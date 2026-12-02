#include <bits/stdc++.h>
using namespace std;

// Mistake: assumes a fair stretch must give both brothers the same number of sacks, so it only
// pairs balances 2 places apart in parity (even length). Sacks 2 3 1 are fair (2 + 1 = 3) with
// an odd length, and this misses them.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    map<long long, long long> seen[2];
    seen[0][0] = 1;
    long long bal = 0, ans = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        bal += (i % 2 == 1) ? x : -x;
        ans += seen[i % 2][bal];
        seen[i % 2][bal]++;
    }
    cout << ans << "\n";
    return 0;
}
