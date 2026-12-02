#include <bits/stdc++.h>
using namespace std;

// Mistake: decides "all odd" only from parity, n % 2 == k % 2, and forgets that every coach
// needs at least 1 student. For n = 3 and k = 5 it prints 1 1 1 1 -1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        if (n % 2 == k % 2) {
            cout << "YES\n";
            for (int i = 0; i < k - 1; i++) cout << 1 << " ";
            cout << n - (k - 1) << "\n";
        } else if (n % 2 == 0 && n >= 2 * k) {
            cout << "YES\n";
            for (int i = 0; i < k - 1; i++) cout << 2 << " ";
            cout << n - 2 * (k - 1) << "\n";
        } else {
            cout << "NO\n";
        }
    }
    return 0;
}
