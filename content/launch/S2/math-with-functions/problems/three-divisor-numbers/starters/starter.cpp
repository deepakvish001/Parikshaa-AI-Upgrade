#include <bits/stdc++.h>
using namespace std;

// Return true if n is prime, else false. Remember: 0 and 1 are not prime.
bool isPrime(long long n) {
    // TODO: your code here
    return false;
}

// Return how many numbers from 1 to n have exactly 3 divisors.
long long countThreeDivisors(long long n) {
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
        cout << countThreeDivisors(n) << '\n';
    }
    return 0;
}
