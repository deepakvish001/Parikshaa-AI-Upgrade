#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

// Return for each title the number of rows where its copies are not together.
vector<long long> splitRows(const vector<int>& c) {
    int s = 0;
    for (int x : c) s += x;
    vector<long long> fact(s + 1, 1), inv(s + 1, 1);
    for (int i = 1; i <= s; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[s] = power(fact[s], MOD - 2);
    for (int i = s; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    long long base = 1;
    for (int x : c) base = base * inv[x] % MOD;
    long long total = fact[s] * base % MOD;
    vector<long long> answer;
    for (int x : c) {
        long long block = fact[s - x + 1] * base % MOD * fact[x] % MOD;  // viz: one
        answer.push_back((total - block + MOD) % MOD);  // viz: put
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<int> c(k);
    for (int& x : c) cin >> x;
    for (long long v : splitRows(c)) cout << v << ' ';
    cout << '\n';
    return 0;
}
