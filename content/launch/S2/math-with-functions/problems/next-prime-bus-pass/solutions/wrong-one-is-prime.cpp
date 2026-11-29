#include <bits/stdc++.h>
using namespace std;

// Wrong: forgets the "n < 2 is not prime" rule. For 0 and 1 the loop never
// runs, so isPrime says true and nextPrime prints 0 or 1.
bool isPrime(long long n) {
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

long long nextPrime(long long n) {
    long long candidate = n;
    while (!isPrime(candidate)) candidate++;
    return candidate;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << nextPrime(n) << '\n';
    }
    return 0;
}
