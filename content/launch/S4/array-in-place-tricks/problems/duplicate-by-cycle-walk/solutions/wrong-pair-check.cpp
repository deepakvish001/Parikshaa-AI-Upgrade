#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: compares every pair of tokens until 2 are equal. When the 2 copies are
// near the end it checks about n^2 / 2 pairs: about 10^10 for n = 1.4 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);
    for (int i = 0; i <= n; i++) cin >> a[i];
    for (int i = 0; i <= n; i++) {
        for (int j = i + 1; j <= n; j++) {
            if (a[i] == a[j]) {
                cout << a[i] << '\n';
                return 0;
            }
        }
    }
    return 0;
}
