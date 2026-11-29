#include <bits/stdc++.h>
using namespace std;

// Bug: shape C is counted with i < n instead of i <= n.
// It misses the last step whenever n is a power of two (n = 1 gives 0 instead of 1).
int main() {
    int t;
    cin >> t;
    while (t--) {
        char c;
        long long n;
        cin >> c >> n;
        long long runs = 0;
        if (c == 'A') runs = n;
        else if (c == 'B') runs = n * n;
        else if (c == 'C') {
            for (long long i = 1; i < n; i *= 2) runs++;
        } else runs = n * (n + 1) / 2;
        cout << runs << "\n";
    }
    return 0;
}
