#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
const int TOP = 1000001;
static long long fact[TOP], invFact[TOP], inverse_[TOP];

void build() {
    fact[0] = fact[1] = invFact[0] = invFact[1] = inverse_[1] = 1;
    for (int i = 2; i < TOP; i++) {
        inverse_[i] = (MOD - MOD / i) * inverse_[MOD % i] % MOD;
        fact[i] = fact[i - 1] * i % MOD;
        invFact[i] = invFact[i - 1] * inverse_[i] % MOD;
    }
}

long long choose(int a, int b) {
    if (b < 0 || b > a) return 0;
    return fact[a] * invFact[b] % MOD * invFact[a - b] % MOD;
}

long long countRings(int n, int m, int b) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
