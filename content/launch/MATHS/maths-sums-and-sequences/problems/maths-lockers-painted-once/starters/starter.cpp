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
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
