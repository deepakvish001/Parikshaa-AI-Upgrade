#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007;

long long inverseOf[200005];

long long power(long long x, long long e) {
    long long result = 1;
    for (; e; e >>= 1, x = x * x % M)
        if (e & 1) result = result * x % M;
    return result;
}

// Return the number of allowed plans modulo 1000000007.
long long bagPlans(int n, int k) {
    long long total = 0, ways = 1;
    for (int i = 0; i <= min(n, k); i++) {
        long long term = ways * power(k - i, n - i) % M;  // viz: term
        total = (total + (i % 2 ? M - term : term)) % M;
        ways = (long long)((unsigned long long)ways * (k - i) % M * (n - i) * inverseOf[i + 1]) % M;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    inverseOf[1] = 1;
    for (int x = 2; x < 200002; x++) inverseOf[x] = (M - M / x) * inverseOf[M % x] % M;
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        cout << bagPlans(n, k) << '\n';
    }
    return 0;
}
