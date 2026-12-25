#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long b, long long e) {
    long long r = 1;
    while (e) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

// queries holds values of n. Return one answer for each, modulo 1000000007.
vector<long long> threadPatterns(const vector<int>& queries) {
    int top = 2 * *max_element(queries.begin(), queries.end());
    vector<long long> fact(top + 1, 1), inv(top + 1, 1);
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[top] = power(fact[top], MOD - 2);
    for (int i = top; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    vector<int> phi(top + 1);
    for (int i = 0; i <= top; i++) phi[i] = i;
    for (int p = 2; p <= top; p++)
        if (phi[p] == p)
            for (int x = p; x <= top; x += p) phi[x] -= phi[x] / p;
    auto choose = [&](int a, int b) { return fact[a] * inv[b] % MOD * inv[a - b] % MOD; };
    vector<long long> answers;
    for (int n : queries) {
        long long total = 0;
        vector<int> divisors;
        for (int d = 1; d * d <= 2 * n; d++) {
            if (2 * n % d) continue;
            divisors.push_back(d);
            if (d * d != 2 * n) divisors.push_back(2 * n / d);
        }
        sort(divisors.begin(), divisors.end());
        for (int s = 0; s < 2 * n; s++) {
            int d = 2 * n / __gcd(s, 2 * n);
            long long fixed = 0;
            if (d == 1) fixed = choose(2 * n, n) * power(n + 1, MOD - 2) % MOD;
            else if (d == 2) fixed = choose(n, n / 2);
            else if (n % d == 0) fixed = choose(2 * n / d, n / d);
            total = (total + fixed) % MOD;  // viz: order
        }
        answers.push_back(total * power(2 * n, MOD - 2) % MOD);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<int> queries(t);
    for (int& n : queries) cin >> n;
    for (long long a : threadPatterns(queries)) cout << a << '\n';
    return 0;
}
