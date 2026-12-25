#include <bits/stdc++.h>
using namespace std;

long long bestLadles(int n, const vector<long long>& a) {
    const long long MOD = 998244353;
    long long x = a[0];
    // one entry for each divisor g built so far: the gcd of the jars that g does not divide, 0 when there are none
    vector<long long> forced = {0};
    for (long long p = 2; p <= 1000; p++) {
        int e = 0;
        while (x % p == 0) {
            x /= p;
            e++;
        }
        if (e == 0) continue;
        vector<long long> low(e + 1, 0);  // low[t]: gcd of the jars with exactly t factors p; low[e]: with e or more
        for (int i = 1; i < n; i++) {
            long long y = a[i], rest = y;
            int t = 0;
            while (t < e && rest % p == 0) {
                rest /= p;
                t++;
            }
            low[t] = __gcd(low[t], y);  // viz: jar
        }
        size_t old = forced.size();
        long long away = 0;
        for (int t = 0; t < e; t++) {
            away = __gcd(away, low[t]);
            for (size_t i = 0; i < old; i++) forced.push_back(__gcd(forced[i], away));
        }
    }
    long long biggest = 0;
    for (int i = 1; i < n; i++) biggest = __gcd(biggest, a[i]);
    long long fullest = *max_element(a.begin() + 1, a.end());
    long long sum = 0;
    for (size_t i = 0; i < forced.size(); i++) {
        long long best = i == 0 ? fullest : forced[i] > 0 ? forced[i] : biggest;
        sum = (sum + best) % MOD;
    }
    return sum;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (long long& x : a) cin >> x;
    cout << bestLadles(n, a) << '\n';
    return 0;
}
