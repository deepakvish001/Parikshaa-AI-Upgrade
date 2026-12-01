#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every cut it walks the whole strip again to count the '1' on the
// left and the '0' on the right. That is (n + 1) * n steps: about 6.4 * 10^11 for n = 8 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        int best = n;
        for (int c = 0; c <= n; c++) {
            int cost = 0;
            for (int i = 0; i < c; i++) cost += (s[i] == '1');
            for (int i = c; i < n; i++) cost += (s[i] == '0');
            best = min(best, cost);
        }
        cout << best << '\n';
    }
    return 0;
}
