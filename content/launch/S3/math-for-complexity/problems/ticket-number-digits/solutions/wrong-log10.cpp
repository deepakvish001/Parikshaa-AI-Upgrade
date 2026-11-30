#include <bits/stdc++.h>
using namespace std;

// Bug: (double)n keeps only about 16 digits. 999999999999999999 becomes 1e18,
// log10 gives exactly 18, and the program prints 19 instead of 18.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        int digits = (int)log10((double)n) + 1;
        cout << digits << "\n";
    }
    return 0;
}
