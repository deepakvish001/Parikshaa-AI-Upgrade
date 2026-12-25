#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef array<array<unsigned long long, 8>, 8> Mat;

Mat times(const Mat& x, const Mat& y, int k) {
    Mat z{};
    for (int i = 0; i < k; i++)
        for (int j = 0; j < k; j++) {
            unsigned long long v = 0;
            for (int m = 0; m < k; m++) v += x[i][m] * y[m][j];
            z[i][j] = v % MOD;
        }
    return z;
}

// queries[i] = {s, t, lo, hi} with gardens numbered from 1.
vector<long long> windowWalks(const vector<vector<long long>>& ways, const vector<array<long long, 4>>& queries) {
    int k = ways.size();
    Mat step{}, total{};
    for (int i = 0; i < k; i++) {
        total[i][i] = 1;
        for (int j = 0; j < k; j++) step[i][j] = ways[i][j] % MOD;
    }
    vector<Mat> jumps, sums;
    for (int level = 0; level < 60; level++) {
        jumps.push_back(step);
        sums.push_back(total);
        Mat more = times(total, step, k);
        for (int i = 0; i < k; i++)
            for (int j = 0; j < k; j++) total[i][j] = (total[i][j] + more[i][j]) % MOD;
        step = times(step, step, k);
    }
    auto shorter = [&](int s, int t, long long length) {
        array<unsigned long long, 8> row{};
        row[s] = 1;
        long long found = 0;
        for (int j = 0; length > 0; j++, length >>= 1) {
            if (!(length & 1)) continue;
            unsigned long long add = 0;
            for (int m = 0; m < k; m++) add += row[m] * sums[j][m][t];
            found = (found + (long long)(add % MOD)) % MOD;  // viz: bit
            array<unsigned long long, 8> next{};
            for (int c = 0; c < k; c++) {
                unsigned long long v = 0;
                for (int m = 0; m < k; m++) v += row[m] * jumps[j][m][c];
                next[c] = v % MOD;
            }
            row = next;
        }
        return found;
    };
    vector<long long> answers;
    for (auto& [s, t, lo, hi] : queries)
        answers.push_back((shorter(s - 1, t - 1, hi + 1) - shorter(s - 1, t - 1, lo) + MOD) % MOD);
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    vector<vector<long long>> ways(k, vector<long long>(k));
    for (auto& row : ways)
        for (auto& x : row) cin >> x;
    vector<array<long long, 4>> queries(q);
    for (auto& query : queries)
        for (auto& x : query) cin >> x;
    for (long long a : windowWalks(ways, queries)) cout << a << '\n';
    return 0;
}
