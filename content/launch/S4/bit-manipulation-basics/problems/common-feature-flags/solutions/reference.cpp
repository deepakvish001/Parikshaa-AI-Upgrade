#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int all_and = a[0];  // start from a real user, not from 0
    int seen = 0;        // features that at least 1 user has
    int more = 0;        // features that at least 2 users have
    for (int i = 0; i < n; i++) {
        int m = a[i];
        all_and &= m;
        more |= seen & m;  // viz: more
        seen |= m;  // viz: seen
    }
    // Exactly 1 user: seen by someone, but not by 2 or more. Every mask is below 2^30, so int is enough.
    int once = seen & ~more;  // viz: once
    cout << all_and << ' ' << seen << ' ' << __builtin_popcount(once) << '\n';
    return 0;
}
