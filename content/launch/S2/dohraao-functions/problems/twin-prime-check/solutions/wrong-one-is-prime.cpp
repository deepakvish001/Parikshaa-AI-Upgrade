#include <bits/stdc++.h>
using namespace std;

// Wrong: there is no "n < 2" check, so for n = 1 the loop never runs and 1 is called prime.
// Then 1 and 3 look like a twin pair.
bool isPrime(long long n) {
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

bool isTwinStart(long long n) {
    return isPrime(n) && isPrime(n + 2);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << (isTwinStart(n) ? "YES" : "NO") << '\n';
    }
    return 0;
}
