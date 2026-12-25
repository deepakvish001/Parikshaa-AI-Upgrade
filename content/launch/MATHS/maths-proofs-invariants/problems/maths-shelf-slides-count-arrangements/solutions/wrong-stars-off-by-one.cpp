#include <bits/stdc++.h>
using namespace std;

// Return the number of reachable shelves modulo 1000000007.
long long countShelves(int k, const string& shelf) {
    const long long mod = 1000000007;
    int zeros = 0, packs = 0, run = 0;
    for (char ch : shelf + "0") {
        if (ch == '1') {
            run++;  // viz: book
        } else {
            packs += run / k;
            zeros++;  // viz: gap
            run = 0;
        }
    }
    zeros--;
    if (zeros == 0) return 1;
    zeros--;
    int top = packs + zeros;
    vector<long long> fact(top + 1, 1);
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[zeros] * fact[packs] % mod, inverse = 1;
    for (long long e = mod - 2; e > 0; e >>= 1) {
        if (e & 1) inverse = inverse * base % mod;
        base = base * base % mod;
    }
    return fact[top] * inverse % mod;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string shelf;
    cin >> n >> k >> shelf;
    cout << countShelves(k, shelf) << '\n';
    return 0;
}
