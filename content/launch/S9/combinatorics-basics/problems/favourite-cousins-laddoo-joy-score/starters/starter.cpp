#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
const int TOP = 2000001;
static long long fact[TOP], invFact[TOP];

void build() {
    fact[0] = 1;
    for (int i = 1; i < TOP; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[TOP - 1], out = 1;
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) out = out * base % MOD;
    invFact[TOP - 1] = out;
    for (int i = TOP - 1; i > 0; i--) invFact[i - 1] = invFact[i] * i % MOD;
}

long long totalJoy(int n, int k, int m) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
