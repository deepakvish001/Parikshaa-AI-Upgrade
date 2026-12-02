#include <bits/stdc++.h>
using namespace std;

// Mistake: fills the extra places with 0, which is safe when k >= 1 (0 is already there), but for
// k = 0 the board must not show 0 at all. For n = 3, k = 0 it prints 0 0 0, whose MEX is 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        if (k > n) {
            out += "-1\n";
            continue;
        }
        for (long long i = 0; i < n; i++) {
            out += to_string(i < k ? i : 0);
            out += (i + 1 < n ? ' ' : '\n');
        }
    }
    cout << out;
    return 0;
}
