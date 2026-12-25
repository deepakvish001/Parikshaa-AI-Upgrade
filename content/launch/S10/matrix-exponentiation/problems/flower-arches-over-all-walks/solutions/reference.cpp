#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef vector<vector<long long>> Mat;

Mat times(const Mat& x, const Mat& y) {
    int n = x.size();
    Mat z(n, vector<long long>(n, 0));
    for (int i = 0; i < n; i++)
        for (int k = 0; k < n; k++)
            for (int j = 0; j < n; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
    return z;
}

// fountains are numbered from 1; each edge is {u, v, r}.
long long totalArches(int n, const vector<array<int, 3>>& edges, long long L, int s, int t) {
    Mat A(n, vector<long long>(n, 0)), D = A;
    for (auto [u, v, r] : edges) {
        A[u - 1][v - 1]++;
        D[u - 1][v - 1] += r;
    }
    vector<long long> ways(n, 0), arches(n, 0);
    ways[s - 1] = 1;
    for (; L > 0; L >>= 1) {
        if (L & 1) {
            vector<long long> newWays(n, 0), newArches(n, 0);
            for (int j = 0; j < n; j++) {
                for (int i = 0; i < n; i++) {
                    newWays[j] = (newWays[j] + ways[i] * A[i][j]) % MOD;
                    newArches[j] = (newArches[j] + ways[i] * D[i][j] + arches[i] * A[i][j] % MOD) % MOD;
                }  // viz: cell
            }
            ways = newWays;
            arches = newArches;
        }
        Mat left = times(A, D), right = times(D, A);
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) D[i][j] = (left[i][j] + right[i][j]) % MOD;
        A = times(A, A);
    }
    return arches[t - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, t;
    long long L;
    cin >> n >> m >> L >> s >> t;
    vector<array<int, 3>> edges(m);
    for (auto& e : edges) cin >> e[0] >> e[1] >> e[2];
    cout << totalArches(n, edges, L, s, t) << '\n';
    return 0;
}
