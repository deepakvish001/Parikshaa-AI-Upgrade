#include <bits/stdc++.h>
using namespace std;

long long countMarked(long long n, int K) {
    int r = (int)sqrtl((long double)n);
    vector<char> omega(r + 1, 0), freeSq(r + 1, 1);
    for (int p = 2; p <= r; p++) {
        if (omega[p]) continue;
        for (int m = p; m <= r; m += p) omega[m]++;
        for (long long m = (long long)p * p; m <= r; m += (long long)p * p) freeSq[m] = 0;
    }
    long long sums[21] = {};
    for (int m = 1; m <= r; m++) {
        int w = omega[m];  // viz: m
        unsigned sq = (unsigned)m * (unsigned)m;
        if (freeSq[m]) sums[w] += n / sq;
    }
    long long total = 0;
    for (int w = K; w <= 20; w++) {
        long long c = 1;
        for (int i = 1; i <= K; i++) c = c * (w - K + i) / i;
        total += ((w - K) % 2 ? -c : c) * sums[w];
    }
    return total;
}

int main() {
    long long n;
    int K;
    cin >> n >> K;
    cout << countMarked(n, K) << '\n';
    return 0;
}
