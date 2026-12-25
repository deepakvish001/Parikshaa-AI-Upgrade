#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long base, long long e) {
    long long r = 1;
    for (base %= MOD; e > 0; e >>= 1, base = base * base % MOD) {
        if (e & 1) r = r * base % MOD;
    }
    return r;
}

// Return the number of necklaces with 1..a red and 1..b blue beads, modulo MOD.
long long countNecklaces(int a, int b) {
    vector<long long> fact(a + b + 1, 1);
    for (int i = 2; i <= a + b; i++) fact[i] = fact[i - 1] * i % MOD;
    int top = max(a, b), most = min(a, b);
    vector<long long> under(top + 1, 1), inverse(top + 1, 0), ones(top + 1, 0);
    under[top] = power(fact[top], MOD - 2);  // under[i] = 1 / i!
    for (int i = top; i >= 1; i--) under[i - 1] = under[i] * i % MOD;
    for (int i = 1; i <= top; i++) {
        inverse[i] = under[i] * fact[i - 1] % MOD;
        ones[i] = (ones[i - 1] + inverse[i]) % MOD;
    }
    vector<int> phi(most + 1);
    for (int i = 0; i <= most; i++) phi[i] = i;
    for (int p = 2; p <= most; p++) {
        if (phi[p] != p) continue;
        for (int j = p; j <= most; j += p) phi[j] -= phi[j] / p;
    }
    long long total = 0;
    for (int g = 1; g <= most; g++) {
        int y = b / g;
        long long rows = 0;
        for (int x = a / g; x >= 1; x--) {
            rows = (rows + fact[x + y] * (under[x] * inverse[x] % MOD)) % MOD;  // viz: rows
        }
        rows = (rows * under[y] - ones[a / g] + MOD) % MOD;
        total = (total + max(1, g - 1) * inverse[g] % MOD * rows) % MOD;  // viz: add
    }
    return total;
}

int main() {
    int a, b;
    cin >> a >> b;
    cout << countNecklaces(a, b) << '\n';
    return 0;
}
