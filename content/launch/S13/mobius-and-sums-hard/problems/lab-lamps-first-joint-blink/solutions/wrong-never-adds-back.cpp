#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs i < j whose lamps blink together by second L.
long long countPairs(int n, long long L, const vector<int>& a) {
    int top = *max_element(a.begin(), a.end());
    vector<int> cnt(top + 1, 0), mu(top + 1, 0);
    for (int x : a) cnt[x]++;
    mu[1] = 1;
    for (int i = 1; i <= top; i++)
        if (mu[i])
            for (int j = 2 * i; j <= top; j += i) mu[j] -= mu[i];
    vector<vector<int>> parts(top + 1);  // parts[D]: every d that divides D, d squarefree
    for (int d = 1; d <= top; d++)
        if (mu[d])
            for (int m = d; m <= top; m += d) parts[m].push_back(d);
    long long ordered = 0;  // pairs (i, j) in both orders, and i = j too
    for (int D = 1; D <= top; D++) {
        long long K = top / D, here = 0;
        vector<long long> pre(K + 1, 0);
        for (int u = 1; u <= K; u++) pre[u] = pre[u - 1] + cnt[D * u];
        if (pre[K] > 0) {
            for (int d : parts[D]) {
                long long g = D / d;
                long long T = L * g / ((long long)D * D);
                long long found = 0;
                if (T >= K * K) {
                    found = pre[K] * pre[K];
                } else {
                    for (int u = 1; u <= K; u++)
                        if (cnt[D * u]) found += cnt[D * u] * pre[min(K, T / u)];
                }
                int primes = 0;
                for (int p = 2, left = d; left > 1; p++)
                    if (left % p == 0) left /= p, primes++;
                if (primes < 2) here += mu[d] * found;
            }
        }
        ordered += here;  // viz: divisor
    }
    long long alone = 0;
    for (int x : a) alone += x <= L;
    return (ordered - alone) / 2;
}

int main() {
    int n;
    long long L;
    if (scanf("%d %lld", &n, &L) != 2) return 0;
    vector<int> a(n);
    for (int& x : a) scanf("%d", &x);
    printf("%lld\n", countPairs(n, L, a));
    return 0;
}
