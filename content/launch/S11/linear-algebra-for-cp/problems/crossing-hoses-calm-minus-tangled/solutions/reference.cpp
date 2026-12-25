#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

long long hoseBalance(int n, const vector<string>& can) {
    vector<vector<long long>> a(n, vector<long long>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) a[i][j] = can[i][j] - '0';
    long long det = 1;
    int sign = 1;
    for (int col = 0; col < n; col++) {
        int pivot = col;
        while (pivot < n && a[pivot][col] == 0) pivot++;
        if (pivot == n) return 0;
        if (pivot != col) {
            swap(a[pivot], a[col]);
            sign = -sign;
        }
        det = det * a[col][col] % MOD;  // viz: pivot
        long long inv = power(a[col][col], MOD - 2);
        for (int r = col + 1; r < n; r++) {
            long long f = a[r][col] * inv % MOD;  // viz: row
            if (f == 0) continue;
            for (int c = col; c < n; c++) a[r][c] = (a[r][c] + (MOD - f) * a[col][c]) % MOD;
        }
    }
    return sign < 0 ? (MOD - det) % MOD : det;
}

int main() {
    int n;
    cin >> n;
    vector<string> can(n);
    for (auto& row : can) cin >> row;
    cout << hoseBalance(n, can) << '\n';
    return 0;
}
