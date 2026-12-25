#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}
long long expectedBonus(int n, int k, const vector<int>& a) {
    long long hundred = power(100, MOD - 2);
    long long chance[101], inverse[101];
    for (int x = 0; x <= 100; x++) {
        chance[x] = x * hundred % MOD;
        inverse[x] = power(chance[x], MOD - 2);
    }
    vector<long long> f(n + 1, 0), g(n + 1, 0), before(n + 1, 0);
    vector<long long> p0(k, 0), p1(k, 0), p2(k, 0);
    p0[0] = 1;
    for (int i = 0; i < n; i++) {
        long long yes = chance[a[i]], no = (1 - yes + MOD) % MOD;
        vector<long long> q0(k, 0), q1(k, 0), q2(k, 0);
        for (int r = 0; r < k; r++) {
            q0[0] = (q0[0] + p0[r] * no) % MOD;
            q1[0] = (q1[0] + p1[r] * no) % MOD;
            q2[0] = (q2[0] + p2[r] * no) % MOD;
            int t = (r + 1) % k;
            long long e1 = p1[r], e2 = p2[r];
            if (t == 0) {
                e2 = (e2 + 2 * e1 + p0[r]) % MOD;
                e1 = (e1 + p0[r]) % MOD;
            }
            q0[t] = (q0[t] + p0[r] * yes) % MOD;
            q1[t] = (q1[t] + e1 * yes) % MOD;
            q2[t] = (q2[t] + e2 * yes) % MOD;
        }
        p0 = q0, p1 = q1, p2 = q2;
    }
    long long slow = 0;
    for (long long v : p2) slow = (slow + v) % MOD;
    return slow;
    long long window = 1, answer = 0;
    int zeros = 0;
    for (int i = 1; i <= n; i++) {
        if (a[i - 1]) window = window * chance[a[i - 1]] % MOD;
        else zeros++;
        if (i > k) {
            if (a[i - k - 1]) window = window * inverse[a[i - k - 1]] % MOD;
            else zeros--;
        }
        if (i >= k && !zeros) {
            int j = i - k;
            long long taken = j ? (1 - chance[a[j - 1]] + MOD) % MOD : 1;
            f[i] = window * ((f[j] + taken) % MOD) % MOD;  // viz: ends
            g[i] = window * ((g[j] + f[j] + (j ? taken * before[j - 1] % MOD : 0)) % MOD) % MOD;
        }
        before[i] = (before[i - 1] + f[i]) % MOD;
        answer = (answer + f[i] + 2 * g[i]) % MOD;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << expectedBonus(n, k, a) << '\n';
    return 0;
}
