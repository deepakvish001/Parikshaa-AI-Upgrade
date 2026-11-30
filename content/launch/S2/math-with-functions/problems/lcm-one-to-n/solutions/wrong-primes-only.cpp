#include <bits/stdc++.h>
using namespace std;

bool isPrime(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return false;
    return true;
}

// Wrong: multiplies only the primes up to n. It forgets prime powers:
// 4 needs two 2s, so for n = 4 it prints 2 * 3 = 6 instead of 12.
int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        long long ans = 1;
        for (int i = 2; i <= n; i++)
            if (isPrime(i)) ans *= i;
        cout << ans << '\n';
    }
    return 0;
}
