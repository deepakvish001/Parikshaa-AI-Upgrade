#include <bits/stdc++.h>
using namespace std;

// Mistake: takes the square root in double and truncates. A double has 53 bits, so near 10^18
// the number k^2 - 1 is rounded to k^2 before sqrt runs, and the root comes out 1 too big:
// sqrt((double)999999999999999999) is exactly 10^9.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long l, r;
        cin >> l >> r;
        long long hi = (long long)sqrt((double)r);
        long long lo = (long long)sqrt((double)(l - 1));
        cout << hi - lo << "\n";
    }
    return 0;
}
