#include <bits/stdc++.h>
using namespace std;

const long long P = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    b %= P;
    while (e > 0) {
        if (e & 1) r = r * b % P;
        b = b * b % P;
        e >>= 1;
    }
    return r;
}
// Return the chance that all k gaps are at most M, modulo P.
long long noLongGap(long long k, long long L, long long M) {
    vector<long long> inv(k + 2, 1);
    for (int i = 2; i <= k; i++) {
        inv[i] = (P - P / i) * inv[P % i] % P;  // viz: table
    }
    long long share = power(L, P - 2);
    long long total = 0, ways = 1;
    for (long long j = 0; j <= k && j * M <= L; j++) {
        long long term = ways * power((L - j * M) * share % P, k - 1) % P;
        total = (j % 2 == 0 ? total + term : total - term + P) % P;  // viz: term
        ways = ways * (k - j) % P * inv[j + 1] % P;
    }
    return total;
}

int main() {
    long long k, L, M;
    cin >> k >> L >> M;
    cout << noLongGap(k, L, M) << '\n';
    return 0;
}
