#include <bits/stdc++.h>
using namespace std;

int digitSum(long long n) {
    int sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    return sum;
}

bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++)
        if (n % i == 0) return false;
    return true;
}

int main() {
    long long nums[] = {23, 47, 100, 999};
    for (long long n : nums) {
        int s = digitSum(n);
        cout << n << " -> " << s << (isPrime(s) ? " prime" : " not prime") << '\n';
    }
    return 0;
}
