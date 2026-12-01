#include <bits/stdc++.h>
using namespace std;

// Bug: forgets that every f(0) is a call too. It counts only the calls with n > 0 (2^b - 1)
// and a depth of b, so every answer is too small.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        int bits = 0;
        for (long long m = n; m > 0; m /= 2) bits++;
        cout << (1LL << bits) - 1 << " " << bits << "\n";
    }
    return 0;
}
