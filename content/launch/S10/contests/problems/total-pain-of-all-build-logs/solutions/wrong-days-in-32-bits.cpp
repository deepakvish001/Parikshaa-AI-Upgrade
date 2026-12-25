#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef vector<vector<long long>> Mat;

Mat matmul(const Mat& x, const Mat& y) {
    int rows = x.size(), mid = y.size(), cols = y[0].size();
    Mat z(rows, vector<long long>(cols, 0));
    for (int i = 0; i < rows; i++)
        for (int m = 0; m < mid; m++) {
            if (!x[i][m]) continue;
            for (int j = 0; j < cols; j++) z[i][j] = (z[i][j] + x[i][m] * y[m][j]) % MOD;
        }
    return z;
}

int releasePain(long long n, int k) {
    int size = 3 * (k + 1);
    Mat step(size, vector<long long>(size, 0));
    Mat vec(1, vector<long long>(size, 0));
    vec[0][0] = 1;
    for (int s = 0; s <= k; s++) {
        for (int j = 0; j < 3; j++) step[3 * s + j][j] = 1;
        if (s < k) {
            int t = 3 * (s + 1);
            step[3 * s][t] = step[3 * s][t + 1] = step[3 * s][t + 2] = 1;
            step[3 * s + 1][t + 1] = 1;
            step[3 * s + 1][t + 2] = 2;
            step[3 * s + 2][t + 2] = 1;  // viz: build
        }
    }
    n = (int)n;
    while (n > 0) {
        if (n & 1) vec = matmul(vec, step);
        step = matmul(step, step);
        n >>= 1;  // viz: bit
    }
    long long total = 0;
    for (int s = 0; s <= k; s++) total = (total + vec[0][3 * s + 2]) % MOD;
    return (int)total;
}

int main() {
    long long n;
    int k;
    cin >> n >> k;
    cout << releasePain(n, k) << '\n';
    return 0;
}
