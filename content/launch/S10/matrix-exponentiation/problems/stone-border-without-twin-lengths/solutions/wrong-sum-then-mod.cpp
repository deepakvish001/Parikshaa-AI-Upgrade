#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef array<array<long long, 9>, 9> Mat;

Mat times(const Mat& x, const Mat& y) {
    Mat z{};
    for (int i = 0; i < 9; i++)
        for (int j = 0; j < 9; j++) {
            unsigned long long total = 0;
            for (int k = 0; k < 9; k++) total += (unsigned long long)x[i][k] * (unsigned long long)y[k][j] * 4;
            z[i][j] = total / 4 % MOD;
        }
    return z;
}

long long countBorders(long long n, long long c1, long long c2, long long c3) {
    long long pair12 = c1 % MOD * c2 % MOD;
    long long first[3][3] = {{c1, 0, 0}, {0, c2, 0}, {pair12, pair12, c3}};
    if (n <= 3) return (first[n - 1][0] + first[n - 1][1] + first[n - 1][2]) % MOD;
    long long colours[3] = {c1, c2, c3};
    Mat step{};
    for (int last = 0; last < 3; last++)
        for (int other = 0; other < 3; other++)
            if (other != last) step[last][3 * last + other] = colours[last];
    for (int i = 0; i < 6; i++) step[3 + i][i] = 1;
    array<long long, 9> state{};
    for (int i = 0; i < 9; i++) state[i] = first[2 - i / 3][i % 3];
    for (long long e = n - 3; e > 0; e >>= 1) {
        if (e & 1) {
            array<long long, 9> out{};
            for (int i = 0; i < 9; i++) {
                for (int j = 0; j < 9; j++) out[i] = (out[i] + step[i][j] * state[j]) % MOD;  // viz: row
            }
            state = out;
        }
        step = times(step, step);
    }
    return (state[0] + state[1] + state[2]) % MOD;
}

int main() {
    long long n, c1, c2, c3;
    cin >> n >> c1 >> c2 >> c3;
    cout << countBorders(n, c1, c2, c3) << '\n';
    return 0;
}
