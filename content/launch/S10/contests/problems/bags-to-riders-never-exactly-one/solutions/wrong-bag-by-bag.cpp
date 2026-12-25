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
    vector<long long> two(k + 1, 0), one(k + 1, 0), now(k + 1, 0);
    two[0] = 1;
    for (int bags = 1; bags <= n; bags++) {
        now.assign(k + 1, 0);
        for (int j = 1; j <= min(k, bags / 2); j++)
            now[j] = (one[j] * j + two[j - 1] * (bags - 1) % M * (k - j + 1)) % M;
        two = one;
        one = now;
        if (bags == 1) two[0] = 1, one[0] = 0;
        else if (bags == 2) two[0] = 0;
    }
    long long total = 0;
    for (long long x : one) total = (total + x) % M;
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
