#include <bits/stdc++.h>
using namespace std;

// Return the sum of the digits of n. n can be up to 10^18.
int digitSum(long long n) {
    // TODO: your code here
    return 0;
}

// Return true if x is prime. Remember: 0 and 1 are not prime.
bool isPrime(int x) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        int s = digitSum(n);
        cout << (isPrime(s) ? "LUCKY" : "PLAIN") << '\n';
    }
    return 0;
}
