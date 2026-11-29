#include <bits/stdc++.h>
using namespace std;

// Bug: 1 << (k + 1) is an int shift, so the formula breaks as soon as 2^(k+1) passes 32 bits,
// even though the result is stored in long long.
int main() {
    int t;
    cin >> t;
    while (t--) {
        int k;
        cin >> k;
        long long total = (1 << (k + 1)) - 1;
        cout << total << "\n";
    }
    return 0;
}
