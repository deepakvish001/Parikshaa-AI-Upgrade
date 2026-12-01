#include <bits/stdc++.h>
using namespace std;

// Wrong: stops at i < sqrt(n) instead of i * i <= n, so for n = 49 it never tries 7
// and prints 49, which is not prime.
long long largestPrimeFactor(long long n) {
    long long answer = 1;
    for (long long i = 2; i < (long long)sqrt((double)n); i++) {
        while (n % i == 0) {
            answer = i;
            n /= i;
        }
    }
    if (n > 1) answer = n;
    return answer;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << largestPrimeFactor(n) << '\n';
    }
    return 0;
}
