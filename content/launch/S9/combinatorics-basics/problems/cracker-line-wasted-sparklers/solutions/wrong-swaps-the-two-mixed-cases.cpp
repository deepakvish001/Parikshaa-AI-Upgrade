#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
static long long fact[200005], inv[200005];

long long power(long long b, long long e) {
    long long out = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) out = out * b % MOD;
    return out;
}

long long choose(int a, int b) {
    if (a < 0 || b < 0 || b > a) return 0;
    return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
}

long long totalWaste(const string& s, int r) {
    int n = s.size();
    int q = count(s.begin(), s.end(), '?');
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    long long fixedFixed = choose(q, r), markFixed = choose(q - 1, r);
    long long fixedMark = choose(q - 1, r - 1), markMark = choose(q - 2, r - 1);
    long long ones = 0, marks = 0, total = 0;
    for (char ch : s) {
        if (ch == '0') {
            total = (total + ones * fixedFixed + marks * markFixed) % MOD;  // viz: spark
        } else if (ch == '?') {
            total = (total + ones * fixedMark + marks * markMark) % MOD;  // viz: unknown
            marks++;
        } else {
            ones++;  // viz: bomb
        }
    }
    return total;
}

int main() {
    int n, r;
    string s;
    cin >> n >> r >> s;
    cout << totalWaste(s, r) << '\n';
    return 0;
}
