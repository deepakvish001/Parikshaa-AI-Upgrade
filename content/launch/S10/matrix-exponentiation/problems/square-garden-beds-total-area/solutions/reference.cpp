#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef array<array<long long, 4>, 4> Mat;

Mat times(const Mat& x, const Mat& y) {
    Mat z{};
    for (int i = 0; i < 4; i++)
        for (int k = 0; k < 4; k++)
            for (int j = 0; j < 4; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
    return z;
}

long long totalArea(long long n, long long a, long long b, long long p, long long q) {
    a %= MOD, b %= MOD, p %= MOD, q %= MOD;
    if (n == 1) return a * a % MOD;
    long long pp = p * p % MOD, qq = q * q % MOD;
    long long cross = 2 * p % MOD * q % MOD;
    Mat step = {{{pp, qq, cross, 0}, {1, 0, 0, 0}, {p, 0, q, 0}, {pp, qq, cross, 1}}};
    array<long long, 4> state = {b * b % MOD, a * a % MOD, a * b % MOD, (a * a + b * b) % MOD};
    for (long long e = n - 2; e > 0; e >>= 1) {
        if (e & 1) {
            array<long long, 4> out{};
            for (int i = 0; i < 4; i++) {
                for (int j = 0; j < 4; j++) out[i] = (out[i] + step[i][j] * state[j]) % MOD;  // viz: row
            }
            state = out;
        }
        step = times(step, step);
    }
    return state[3];
}

int main() {
    long long n, a, b, p, q;
    cin >> n >> a >> b >> p >> q;
    cout << totalArea(n, a, b, p, q) << '\n';
    return 0;
}
