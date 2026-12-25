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

long long budsOnDay(long long n, long long a, long long b, long long p, long long q, long long r, long long s) {
    if (n == 1) return a % MOD;
    Mat step = {{{p % MOD, q % MOD, r % MOD, (r + s) % MOD}, {1, 0, 0, 0}, {0, 0, 1, 1}, {0, 0, 0, 1}}};
    array<long long, 4> state = {b % MOD, a % MOD, 2, 1};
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
    return state[0];
}

int main() {
    long long n, a, b, p, q, r, s;
    cin >> n >> a >> b >> p >> q >> r >> s;
    cout << budsOnDay(n, a, b, p, q, r, s) << '\n';
    return 0;
}
