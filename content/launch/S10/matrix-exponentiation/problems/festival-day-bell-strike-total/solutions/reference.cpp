#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef vector<vector<long long>> Mat;

Mat times(const Mat& x, const Mat& y) {
    int size = x.size();
    Mat z(size, vector<long long>(size, 0));
    for (int i = 0; i < size; i++)
        for (int k = 0; k < size; k++)
            for (int j = 0; j < size; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
    return z;
}

Mat power(Mat base, long long e) {
    Mat result(base.size(), vector<long long>(base.size(), 0));
    for (size_t i = 0; i < base.size(); i++) result[i][i] = 1;
    for (; e > 0; e >>= 1) {
        if (e & 1) result = times(result, base);
        base = times(base, base);
    }
    return result;
}

long long festivalTotal(long long x, long long y, long long p, long long q, long long f, long long g, long long c) {
    Mat day = {{p % MOD, q % MOD}, {1, 0}};
    Mat start = power(day, f - 1);
    Mat jump = power(day, g);
    Mat step = {{jump[0][0], jump[0][1], 0, 0}, {jump[1][0], jump[1][1], 0, 0}, {1, 0, 1, 0}, {0, 1, 0, 1}};
    vector<long long> state(4, 0);
    for (int i = 0; i < 2; i++) state[i] = (start[i][0] * (y % MOD) + start[i][1] * (x % MOD)) % MOD;
    for (long long e = c; e > 0; e >>= 1) {
        if (e & 1) {
            vector<long long> out(4, 0);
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
    long long x, y, p, q, f, g, c;
    cin >> x >> y >> p >> q >> f >> g >> c;
    cout << festivalTotal(x, y, p, q, f, g, c) << '\n';
    return 0;
}
