#include <bits/stdc++.h>
using namespace std;

static long long P, F[100005], I[100005];

pair<long long, long long> lastPeg(long long n, long long K) {
    long long top = 1;
    while (top <= n / P) top *= P;
    long long k = 0, mark = 1;
    bool tight = true;
    for (; top > 0; top /= P) {
        long long a = n / top % P, b = K / top % P;
        long long d = tight ? min(a, b) : a;
        if (d < b) tight = false;
        long long ways = 1;
        for (long long j = 1; j <= min(d, a - d) && j <= 200; j++) ways = (long long)((unsigned long long)ways * (unsigned long long)(a - j + 1)) / j;
        mark = mark * (((ways % P) + P) % P) % P;
        k += d * top;  // viz: digit
    }
    return {k, mark};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t >> P;
    F[0] = 1;
    for (int i = 1; i < P; i++) F[i] = F[i - 1] * i % P;
    long long base = F[P - 1], result = 1;
    for (long long e = P - 2; e > 0; e >>= 1) {
        if (e & 1) result = result * base % P;
        base = base * base % P;
    }
    I[P - 1] = result;
    for (int i = P - 1; i > 0; i--) I[i - 1] = I[i] * i % P;
    while (t--) {
        long long n, K;
        cin >> n >> K;
        auto [k, mark] = lastPeg(n, K);
        cout << k << ' ' << mark << '\n';
    }
    return 0;
}
