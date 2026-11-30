#include <bits/stdc++.h>
using namespace std;

// Return the largest prime that divides n (n >= 2).
// Tip: divide out each factor while i * i <= n, then look at what is left.
long long largestPrimeFactor(long long n) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << largestPrimeFactor(n) << '\n';
    }
    return 0;
}
