#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long power(long long a, long long e) {
    long long r = 1;
    for (a %= MOD; e; e >>= 1, a = a * a % MOD) {
        if (e & 1) r = r * a % MOD;
    }
    return r;
}

// x[i][j]: pages of diary i that show star j.
long long bindings(int n, int K, const vector<vector<int>>& x) {
    vector<long long> pages(K, 0);
    for (auto& row : x) {
        for (int j = 0; j < K; j++) pages[j] += row[j];
    }
    vector<vector<long long>> small(K, vector<long long>(K, 0));
    for (int a = 0; a < K; a++) small[a][a] = 1;
    long long result = 1;
    for (int i = 0; i + 1 < n; i++) {
        long long lines = 0;  // all pairs of equal stars between diary i and any diary, itself too
        for (auto& other : x) {
            for (int j = 0; j < K; j++) lines += x[i][j] * other[j];
        }
        if (lines == 0) return 0;
        result = result * lines % MOD;  // viz: diary
        long long inverse = power(lines, MOD - 2);
        for (int a = 0; a < K; a++) {
            long long part = x[i][a] * inverse % MOD;
            for (int b = 0; b < K; b++) small[a][b] = (small[a][b] + (MOD - part) * x[i][b]) % MOD;
        }
    }
    for (int a = 0; a < K; a++) {
        int pivot = a;
        while (pivot < K && small[pivot][a] == 0) pivot++;
        if (pivot == K) return 0;
        if (pivot != a) {
            swap(small[a], small[pivot]);
            result = (MOD - result) % MOD;
        }
        result = result * small[a][a] % MOD;
        long long inverse = power(small[a][a], MOD - 2);
        for (int r = a + 1; r < K; r++) {
            long long times = small[r][a] * inverse % MOD;
            for (int b = a; b < K; b++) small[r][b] = (small[r][b] + (MOD - times) * small[a][b]) % MOD;
        }
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K;
    cin >> n >> K;
    vector<vector<int>> x(n, vector<int>(K));
    for (auto& row : x) {
        for (int& v : row) cin >> v;
    }
    cout << bindings(n, K, x) << '\n';
    return 0;
}
