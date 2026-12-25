#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long countReplantings(const vector<int>& old, const vector<int>& pots) {
    int n = old.size();
    vector<long long> fact(n + 1, 1), inverse(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    long long result = 1, base = fact[n];
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    inverse[n] = result;
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    vector<int> beds(n + 1, 0), have(n + 1, 0);
    for (int colour : old) beds[colour]++;
    for (int colour : pots) have[colour]++;
    vector<long long> forced = {1};
    for (int colour = 1; colour <= n; colour++) {
        int a = beds[colour], b = have[colour];
        if (!a || !b) continue;
        vector<long long> product(forced.size() + min(a, b), 0);
        for (int j = 0; j <= min(a, b); j++) {
            long long rook = fact[a] * inverse[a - j] % MOD * fact[b] % MOD * inverse[b - j] % MOD * inverse[j] % MOD * inverse[j] % MOD;
            for (size_t i = 0; i < forced.size(); i++) product[i + j] = (product[i + j] + rook * forced[i]) % MOD;
        }
        forced = product;  // viz: colour
    }
    long long total = 0;
    for (size_t j = 0; j < forced.size(); j++) {
        long long term = forced[j] * fact[n - j] % MOD;
        total = (total + (j % 2 == 0 ? term : MOD - term)) % MOD;  // viz: sign
    }
    for (int b : have) total = total * inverse[b] % MOD;
    return total;
}

int main() {
    int n;
    cin >> n;
    vector<int> old(n), pots(n);
    for (int& v : old) cin >> v;
    for (int& v : pots) cin >> v;
    cout << countReplantings(old, pots) << '\n';
    return 0;
}
