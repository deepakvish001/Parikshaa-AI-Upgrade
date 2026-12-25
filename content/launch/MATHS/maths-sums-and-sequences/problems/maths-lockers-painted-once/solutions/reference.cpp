#include <bits/stdc++.h>
using namespace std;

long long gcdOf(long long x, long long y) {
    while (y) {
        long long rest = x % y;
        x = y;
        y = rest;
    }
    return x;
}

// m + 2m + ... up to n
long long sumOfMultiples(long long m, long long n) {
    long long k = n / m;
    long long part = m * (k * (k + 1) / 2);  // viz: part
    return part;
}

// sum of x in [low, high] that exactly one of a and b divides
long long oneCoatSum(long long low, long long high, long long a, long long b) {
    long long c = a / gcdOf(a, b) * b;
    long long first = sumOfMultiples(a, high) - sumOfMultiples(a, low - 1);
    long long second = sumOfMultiples(b, high) - sumOfMultiples(b, low - 1);
    long long both = sumOfMultiples(c, high) - sumOfMultiples(c, low - 1);
    return first + second - 2 * both;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long low, high, a, b;
        cin >> low >> high >> a >> b;
        cout << oneCoatSum(low, high, a, b) << '\n';
    }
    return 0;
}
