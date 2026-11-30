#include <bits/stdc++.h>
using namespace std;

// Print every divisor of n in increasing order on one line, then '\n'.
// Loop 1: i goes up while i * i <= n. Loop 2: i comes back down and prints n / i.
void printDivisors(long long n) {
    // TODO: your code here
    cout << 0 << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        printDivisors(n);
    }
    return 0;
}
