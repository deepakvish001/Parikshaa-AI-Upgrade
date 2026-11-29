#include <bits/stdc++.h>
using namespace std;

// Prints every divisor of n in increasing order on one line, with no array.
void printDivisors(long long n) {
    // Loop 1, going up: every small divisor i (i * i <= n), smallest first.
    long long i = 1;
    while (i * i <= n) {
        if (n % i == 0) {
            if (i > 1) cout << ' ';  // 1 is always printed first, with no space before it
            cout << i;  // viz: up
        }
        i++;
    }
    // Now i * i > n. Step back to the last i with i * i <= n.
    i--;
    // Loop 2, going down: the partner n / i of each small divisor, smallest first.
    while (i >= 1) {
        // Skip the square root: when i * i == n, the partner is i itself, already printed.
        if (n % i == 0 && i * i != n) {
            cout << ' ' << n / i;  // viz: down
        }
        i--;
    }
    cout << '\n';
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
