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
    const long long mod = 1000000007;
    long long m = p.size();
    if (m > n) return 0;
    vector<int> pi(m, 0);
    for (int i = 1; i < m; i++) {
        int j = pi[i - 1];
        while (j && p[i] != p[j]) j = pi[j - 1];
        pi[i] = j + (p[i] == p[j]);  // viz: border
    }
    long long starts = n - m + 1;
    long long single = starts % mod * power(k, n - m) % mod;
    long long pairs = 0;
    for (int border = pi[m - 1]; border; border = pi[border - 1]) {
        long long d = m - border;
        if (d < starts) {
            pairs = (pairs + (starts - d) % mod * power(k, n - m - d)) % mod;  // viz: period
        }
    }
    long long far = starts - m;
    if (far > 0) {
        long long x = far, y = far + 1;
        if (x % 2 == 0) x /= 2;
        else y /= 2;
        long long ways = (x % mod) * (y % mod) % mod;
        pairs = (pairs + ways * power(k, n - 2 * m)) % mod;
    }
    return (single + 2 * pairs) % mod;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int k;
    string p;
    cin >> n >> k >> p;
    cout << totalPrize(n, k, p) << '\n';
    return 0;
}
