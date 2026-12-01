#include <bits/stdc++.h>
using namespace std;

// Mistake: only checks that the total weight splits evenly into n carts. That is needed,
// but not enough: 1 2 3 6 has total 12 = 2 * 6, yet no pairing gives 6 and 6.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0;
    for (int i = 0; i < 2 * n; i++) {
        long long x;
        cin >> x;
        total += x;
    }
    if (total % n == 0) cout << "YES " << total / n << "\n";
    else cout << "NO\n";
    return 0;
}
