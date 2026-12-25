#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
typedef array<array<long long, 8>, 8> Mat;

Mat times(const Mat& a, const Mat& b, int m) {
    Mat c{};
    for (int i = 0; i < m; i++)
        for (int k = 0; k < m; k++)
            for (int j = 0; j < m; j++) c[i][j] = (c[i][j] + a[i][k] * b[k][j]) % MOD;
    return c;
}

vector<long long> push(const vector<long long>& v, const Mat& a, int m) {
    vector<long long> out(m, 0);
    for (int i = 0; i < m; i++)
        for (int j = 0; j < m; j++) out[j] = (out[j] + v[i] * a[i][j]) % MOD;
    return out;
}

// rota[d][i][j] is '1' when the hop i -> j is open in table d. queries are {n, t}.
vector<long long> callRoutes(const vector<vector<string>>& rota, const vector<pair<long long, int>>& queries) {
    int m = rota[0].size(), size = rota.size();
    vector<Mat> prefix(size + 1, Mat{});
    for (int i = 0; i < m; i++) prefix[0][i][i] = 1;
    for (int d = 0; d < size; d++) {
        Mat table{};
        for (int i = 0; i < m; i++)
            for (int j = 0; j < m; j++) table[i][j] = rota[d][i][j] - '0';
        prefix[d + 1] = times(prefix[d], table, m);
    }
    vector<Mat> power(1, prefix[size]);
    for (int b = 1; b < 60; b++) power.push_back(times(power[b - 1], power[b - 1], m));
    vector<long long> answers;
    for (const auto& query : queries) {
        long long k = (int)(query.first / size);
        int r = query.first % size;
        vector<long long> vec(m, 0);
        vec[0] = 1;
        for (int bit = 0; bit < 60; bit++)
            if (k >> bit & 1) vec = push(vec, power[bit], m);  // viz: jump
        if (r)
            vec = push(vec, prefix[r], m);  // viz: rest
        answers.push_back(vec[query.second - 1]);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, size, q;
    cin >> m >> size >> q;
    vector<vector<string>> rota(size, vector<string>(m));
    for (auto& table : rota)
        for (auto& row : table) cin >> row;
    vector<pair<long long, int>> queries(q);
    for (auto& query : queries) cin >> query.first >> query.second;
    for (long long answer : callRoutes(rota, queries)) cout << answer << '\n';
    return 0;
}
