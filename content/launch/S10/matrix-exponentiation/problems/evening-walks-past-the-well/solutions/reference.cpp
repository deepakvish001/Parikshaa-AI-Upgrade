#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef vector<vector<long long>> Mat;

long long walks(Mat matrix, long long L, int s, int t) {
    int n = matrix.size();
    vector<long long> row(n, 0);
    row[s] = 1;
    while (L > 0) {
        if (L & 1) {
            vector<long long> out(n, 0);
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) out[j] = (out[j] + row[i] * matrix[i][j]) % MOD;
            row = out;
        }
        Mat square(n, vector<long long>(n, 0));
        for (int i = 0; i < n; i++)
            for (int k = 0; k < n; k++)
                for (int j = 0; j < n; j++) square[i][j] = (square[i][j] + matrix[i][k] * matrix[k][j]) % MOD;
        matrix = square;
        L >>= 1;  // viz: bit
    }
    return row[t];
}

// plots are numbered from 1; each edge is {u, v}.
long long countWalks(int n, const vector<pair<int, int>>& edges, long long L, int s, int t, int w) {
    Mat every(n, vector<long long>(n, 0));
    for (auto [u, v] : edges) every[u - 1][v - 1]++;
    Mat dry = every;
    for (int i = 0; i < n; i++) dry[i][w - 1] = dry[w - 1][i] = 0;
    long long total = walks(every, L, s - 1, t - 1);
    long long avoiding = walks(dry, L, s - 1, t - 1);
    return (total - avoiding + MOD) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, t, w;
    long long L;
    cin >> n >> m >> L >> s >> t >> w;
    vector<pair<int, int>> edges(m);
    for (auto& [u, v] : edges) cin >> u >> v;
    cout << countWalks(n, edges, L, s, t, w) << '\n';
    return 0;
}
