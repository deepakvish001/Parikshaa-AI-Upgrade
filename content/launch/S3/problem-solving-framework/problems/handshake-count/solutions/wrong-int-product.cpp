#include <bits/stdc++.h>
using namespace std;

// Bug: n is an int, so n * (n - 1) is computed in 32 bits and overflows from n = 46342,
// even though the result is stored in a long long.
int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        long long ans = n * (n - 1) / 2;
        cout << ans << "\n";
    }
    return 0;
}
