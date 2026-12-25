#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef vector<vector<long long>> Mat;

Mat times(const Mat& x, const Mat& y) {
    int n = x.size();
    Mat z(n, vector<long long>(n, 0));
    for (int i = 0; i < n; i++)
        for (int k = 0; k < n; k++) {
            if (!x[i][k]) continue;
            for (int j = 0; j < n; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
        }
    return z;
}

Mat power(Mat base, long long e) {
    Mat result(base.size(), vector<long long>(base.size(), 0));
    for (size_t i = 0; i < base.size(); i++) result[i][i] = 1;
    for (; e > 0; e >>= 1) {
        if (e & 1) result = times(result, base);
        base = times(base, base);  // viz: square
    }
    return result;
}

// paths[i] = {u, v, w} with beds numbered from 1.
long long bellWalks(int k, const vector<array<int, 3>>& paths, long long n, long long m) {
    int size = 5 * k;
    Mat step(size, vector<long long>(size, 0));
    for (auto& [u, v, w] : paths) step[u - 1][(w - 1) * k + v - 1] += 1;
    for (int i = k; i < size; i++) step[i][i - k] = 1;
    Mat one = power(step, m), tail = power(step, n % m);
    Mat period(k, vector<long long>(k)), rest(k, vector<long long>(k));
    for (int i = 0; i < k; i++)
        for (int j = 0; j < k; j++) period[i][j] = one[i][j], rest[i][j] = tail[i][j];
    Mat all = times(power(period, n / m), rest);
    return all[0][k - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, e;
    long long n, m;
    cin >> k >> e >> n >> m;
    vector<array<int, 3>> paths(e);
    for (auto& path : paths) cin >> path[0] >> path[1] >> path[2];
    cout << bellWalks(k, paths, n, m) << '\n';
    return 0;
}
