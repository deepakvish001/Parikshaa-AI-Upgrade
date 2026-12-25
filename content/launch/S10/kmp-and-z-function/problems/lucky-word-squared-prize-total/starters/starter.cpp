#include <bits/stdc++.h>
using namespace std;

long long power(long long base, long long e) {
    long long result = 1;
    for (; e > 0; e >>= 1) {
        if (e & 1) result = result * base % 1000000007;
        base = base * base % 1000000007;
    }
    return result;
}

// Return the sum over all k^n tickets of (number of places of p) squared, modulo 1000000007.
long long totalPrize(long long n, int k, const string& p) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
