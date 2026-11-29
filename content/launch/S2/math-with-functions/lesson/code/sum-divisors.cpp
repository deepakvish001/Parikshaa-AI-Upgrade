#include <bits/stdc++.h>
using namespace std;

// Sum of the divisors of n smaller than n (proper divisors).
long long properDivisorSum(long long n) {
    if (n == 1) return 0;
    long long sum = 1;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            sum += i;
            if (i != n / i) sum += n / i;
        }
    }
    return sum;
}

int main() {
    long long nums[] = {6, 12, 28, 1};
    for (long long n : nums) {
        long long s = properDivisorSum(n);
        cout << n << ": " << s << (s == n ? " perfect" : s > n ? " abundant" : " deficient") << '\n';
    }
    return 0;
}
