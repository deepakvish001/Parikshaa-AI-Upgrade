#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long b, long long e) {
    long long r = 1;
    b %= MOD;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

long long distinctBadges(long long n, long long s, long long k) {
    // TODO: your code here
    return 0;
}

int main() {
    // read the input, solve, print
    return 0;
}
