#include <bits/stdc++.h>
using namespace std;

// Bug: the values fit in int, so they are read as int, but hi1 * hi2 is then done in 32 bits.
// Any product past 2^31 - 1 wraps around before it reaches the long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    long long p = a[n - 1] * a[n - 2];
    long long q = a[0] * a[1];
    cout << max(p, q) << '\n';
    return 0;
}
