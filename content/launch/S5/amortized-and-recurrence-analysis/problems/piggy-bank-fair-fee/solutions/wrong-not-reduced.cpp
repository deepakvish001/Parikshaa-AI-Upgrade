#include <bits/stdc++.h>
using namespace std;

// Bug: finds the right value S(i) / i but prints it without dividing by the gcd, so 24/9 comes out
// instead of 8/3.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, c, f;
        cin >> n >> c >> f;
        long long num = 1, den = 1, cap = c, copies = 0;
        while (cap <= n - 1) {
            copies += cap;
            long long i = cap + 1;
            num = i + copies;
            den = i;
            if (cap > (n - 1) / f) break;
            cap *= f;
        }
        cout << num << '/' << den << '\n';
    }
    return 0;
}
