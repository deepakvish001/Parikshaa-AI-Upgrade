#include <bits/stdc++.h>
using namespace std;

// Mistake: starts the AND at 0, the way a sum starts at 0. But 0 & anything is 0, so the
// common features always come out as 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int all_and = 0, seen = 0, more = 0;
    for (int i = 0; i < n; i++) {
        int m;
        cin >> m;
        all_and &= m;
        more |= seen & m;
        seen |= m;
    }
    cout << all_and << ' ' << seen << ' ' << __builtin_popcount(seen & ~more) << '\n';
    return 0;
}
