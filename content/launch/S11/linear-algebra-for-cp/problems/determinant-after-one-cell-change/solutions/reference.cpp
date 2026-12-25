#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
typedef vector<vector<long long>> Grid;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// Gauss-Jordan on the first cols columns; returns the signed product of the pivots.
long long reduceRows(Grid& rows, int cols, vector<int>& pivots) {
    long long det = 1;
    int r = 0, height = rows.size();
    for (int c = 0; c < cols; c++) {
        int pick = r;
        while (pick < height && rows[pick][c] == 0) pick++;
        if (pick == height) continue;
        if (pick != r) {
            swap(rows[r], rows[pick]);
            det = (MOD - det) % MOD;
        }
        det = det * rows[r][c] % MOD;
        long long inv = power(rows[r][c], MOD - 2);
        for (auto& x : rows[r]) x = x * inv % MOD;
        for (int k = 0; k < height; k++) {
            long long f = rows[k][c];
            if (f == 0 || k == r) continue;
            for (size_t j = c; j < rows[k].size(); j++) rows[k][j] = (rows[k][j] + (MOD - f) * rows[r][j]) % MOD;  // viz: clear
        }
        pivots.push_back(c);
        r++;
    }
    return det;
}

vector<long long> changedDeterminants(int n, const vector<vector<long long>>& a, const vector<array<int, 3>>& changes) {
    Grid rows(n, vector<long long>(2 * n, 0)), cof(n, vector<long long>(n, 0));
    for (int i = 0; i < n; i++) {
        copy(a[i].begin(), a[i].end(), rows[i].begin());
        rows[i][n + i] = 1;
    }
    vector<int> pivots;
    long long det = reduceRows(rows, n, pivots);
    int rank = pivots.size();
    if (rank == n) {
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) cof[i][j] = det * rows[j][n + i] % MOD;
    } else {
        det = 0;
        if (rank == n - 1) {
            int freeCol = 0;
            while (freeCol < rank && pivots[freeCol] == freeCol) freeCol++;
            vector<long long> x(n, 0), y(rows[n - 1].begin() + n, rows[n - 1].end());
            x[freeCol] = 1;
            for (int k = 0; k < rank; k++) x[pivots[k]] = (MOD - rows[k][freeCol]) % MOD;
            int i0 = 0;
            while (y[i0] == 0) i0++;
            Grid minor;
            for (int i = 0; i < n; i++) {
                if (i == i0) continue;
                minor.emplace_back();
                for (int j = 0; j < n; j++)
                    if (j != freeCol) minor.back().push_back(a[i][j]);
            }
            vector<int> found;
            long long value = reduceRows(minor, n - 1, found);
            if ((int)found.size() < n - 1) value = 0;
            if ((i0 + freeCol) % 2) value = (MOD - value) % MOD;
            long long scale = value * power(y[i0], MOD - 2) % MOD;
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) cof[i][j] = scale * y[i] % MOD * x[j] % MOD;
        }
    }
    vector<long long> out;
    for (const auto& change : changes) {
        int i = change[0] - 1, j = change[1] - 1;
        out.push_back((det + (change[2] - a[i][j] + MOD) % MOD * cof[i][j]) % MOD);  // viz: answer
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<vector<long long>> a(n, vector<long long>(n));
    for (auto& row : a)
        for (auto& x : row) cin >> x;
    vector<array<int, 3>> changes(q);
    for (auto& c : changes) cin >> c[0] >> c[1] >> c[2];
    for (long long x : changedDeterminants(n, a, changes)) cout << x << ' ';
    cout << '\n';
    return 0;
}
