#include <bits/stdc++.h>
using namespace std;

vector<long long> lossAnswers(int n, const vector<array<int, 3>>& lines, const vector<pair<int, int>>& queries) {
    const long long INF = 1000000000000LL;
    vector<vector<long long>> d(n, vector<long long>(n, INF));
    for (int i = 0; i < n; i++) d[i][i] = 0;
    for (const auto& [u, v, w] : lines) {
        if (w < d[u - 1][v - 1]) d[u - 1][v - 1] = d[v - 1][u - 1] = w;
    }
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            for (int k = 0; k < n; k++)
                if (d[i][k] + d[k][j] < d[i][j]) {
                    d[i][j] = d[i][k] + d[k][j];  // viz: shorter
                }
    vector<long long> answers;
    for (const auto& [a, b] : queries) answers.push_back(d[a - 1][b - 1] < INF ? d[a - 1][b - 1] : -1);
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> lines(m);
    for (auto& l : lines) cin >> l[0] >> l[1] >> l[2];
    vector<pair<int, int>> queries(q);
    for (auto& [a, b] : queries) cin >> a >> b;
    for (long long x : lossAnswers(n, lines, queries)) cout << x << '\n';
    return 0;
}
