#include <bits/stdc++.h>
using namespace std;

static const long long MOD = 1000000007;

static long long power(long long x, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, x = x * x % MOD)
        if (e & 1) r = r * x % MOD;
    return r;
}

int countPlans(int n, int k, int a, int b) {
    // TODO: your code here
    return 0;
}

int main() {
    // read the input, solve, print
    return 0;
}
