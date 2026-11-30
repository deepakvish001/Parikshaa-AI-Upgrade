#include <bits/stdc++.h>
using namespace std;

// Wrong: adds the digits themselves, not their factorials. Every one-digit number
// then equals its own sum, so 3 to 9 wrongly print YES, and 145 prints NO.
long long digitSumOnly(long long n) {
    long long total = 0;
    while (n > 0) {
        total += n % 10;
        n /= 10;
    }
    return total;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << (digitSumOnly(n) == n ? "YES" : "NO") << '\n';
    }
    return 0;
}
