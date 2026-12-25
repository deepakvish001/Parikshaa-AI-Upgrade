#include <bits/stdc++.h>
using namespace std;

long long powerIn(long long x, long long p) {
    long long total = 0;
    while (x) {
        x /= p;
        total += x;
    }
    return total;
}

long long binomialMod(int top, int r, long long mod, const vector<int>& primes) {
    if (r < 0 || r > top) return 0;
    long long value = 1 % mod;
    for (int p : primes) {
        if (p > top) break;
        long long e = powerIn(top, p) - powerIn(r, p) - powerIn(top - r, p);  // viz: prime
        for (long long i = 0; i < e; i++) value = value * p % mod;
    }
    return value;
}

// cases holds {n, s, k}. Return the answers modulo mod.
vector<long long> countLogs(const vector<array<int, 3>>& cases, long long mod) {
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
