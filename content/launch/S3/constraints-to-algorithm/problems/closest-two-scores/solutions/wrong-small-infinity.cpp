#include <bits/stdc++.h>
using namespace std;

// Bug: starts best at 1e9 as "infinity". But a gap can be up to 2 * 10^9, so when every gap is
// larger than 10^9 (for example -10^9 and 10^9) the program prints 1000000000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    long long best = 1000000000;
    for (int i = 0; i + 1 < n; i++) best = min(best, a[i + 1] - a[i]);
    cout << best << '\n';
    return 0;
}
