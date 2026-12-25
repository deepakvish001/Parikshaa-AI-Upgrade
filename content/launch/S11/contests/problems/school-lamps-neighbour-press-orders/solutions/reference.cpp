#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// Return {presses, ways}, or {-1, 0} when the row can never be dark.
pair<long long, long long> darkPlan(const string& s) {
    int n = s.size();
    vector<long long> fact(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    int first = -1;
    long long total = 0, divisor = 1, inside = 1;
    for (int i = 0; i < n; i++) {
        if (s[i] == '1') {  // viz: lamp
            if (first < 0) {
                first = i;
            } else {
                int length = i - first;
                total += length;
                divisor = divisor * fact[length] % MOD;
                inside = inside * power(2, length - 1) % MOD;
                first = -1;
            }
        }
    }
    if (first >= 0) return {-1, 0};
    return {total, fact[total] * power(divisor, MOD - 2) % MOD * inside % MOD};
}

int main() {
    string s;
    cin >> s;
    auto answer = darkPlan(s);
    if (answer.first < 0) cout << -1 << '\n';
    else cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
