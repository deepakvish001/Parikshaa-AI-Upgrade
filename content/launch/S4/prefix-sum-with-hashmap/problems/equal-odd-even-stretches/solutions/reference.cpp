#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n + 1, 0);   // a[1..n]; a[0] is not a reading
    for (int i = 1; i <= n; i++) cin >> a[i];
    // bal = (odd readings) - (even readings) among a[1..i]; a stretch is balanced when the
    // balance before it equals the balance after it.
    // cnt[b] = how many earlier balances bal[0..i-1] equal b; bal[0] = 0 gives {0: 1}
    unordered_map<int, long long> cnt;
    cnt.reserve(2 * n + 2);
    cnt[0] = 1;
    int bal = 0;
    long long ans = 0;
    for (int i = 1; i <= n; i++) {
        bal += (a[i] % 2 != 0) ? 1 : -1;   // odd: +1, even: -1 (-7 % 2 is -1, still odd)
        long long c = cnt[bal];
        ans += c;   // viz: count
        cnt[bal] = c + 1;
    }
    cout << ans << "\n";
    return 0;
}
