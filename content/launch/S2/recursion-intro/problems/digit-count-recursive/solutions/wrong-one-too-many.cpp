#include <bits/stdc++.h>
using namespace std;

// Wrong: stops at n == 0 but returns 1 there, so the empty rest after the
// first digit is counted as a digit too: 7 gives 2, 2026 gives 5.
int digitCount(long long n) {
    if (n == 0) return 1;
    return 1 + digitCount(n / 10);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << digitCount(n) << '\n';
    }
    return 0;
}
