#include <bits/stdc++.h>
using namespace std;

// Wrong: prints each pair together, i and then n / i, in one loop.
// Every divisor appears once, but the order is 1 36 2 18 3 12 ..., not increasing.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        bool first = true;
        for (long long i = 1; i * i <= n; i++) {
            if (n % i == 0) {
                if (!first) cout << ' ';
                cout << i;
                first = false;
                if (i != n / i) cout << ' ' << n / i;
            }
        }
        cout << '\n';
    }
    return 0;
}
