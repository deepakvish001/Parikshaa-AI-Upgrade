#include <bits/stdc++.h>
using namespace std;

static long long phiOf(long long n) {
    long long result = n;
    for (long long p = 2; p * p <= n; p++) {
        if (n % p) continue;
        result -= result / p;
        while (n % p == 0) n /= p;
    }
    if (n > 1) result -= result / n;
    return result;
}
static long long powMod(long long b, long long e, long long mod) {
    long long r = 1 % mod;
    b %= mod;
    while (e > 0) {
        if (e & 1) r = r * b % mod;
        b = b * b % mod;
        e >>= 1;
    }
    return r;
}

long long almanacValue(long long m, const vector<string>& tokens) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
