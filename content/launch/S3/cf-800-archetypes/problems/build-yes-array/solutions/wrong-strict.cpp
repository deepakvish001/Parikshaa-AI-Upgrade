#include <bits/stdc++.h>
using namespace std;

// Bug: checks s > n(n+1)/2 instead of s >= n(n+1)/2, so the tightest case, where the only
// answer is exactly 1 2 ... n, prints -1. Sample 1 has n = 4, s = 10: the answer is 1 2 3 4.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, s;
        cin >> n >> s;
        long long need = n * (n + 1) / 2;
        if (s <= need) {
            cout << -1 << '\n';
            continue;
        }
        for (long long v = 1; v < n; v++) cout << v << ' ';
        cout << s - (need - n) << '\n';
    }
    return 0;
}
