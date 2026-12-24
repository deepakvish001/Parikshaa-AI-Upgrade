#include <bits/stdc++.h>
using namespace std;

vector<long long> passFares(int n, const vector<array<int, 3>>& flights, const vector<array<int, 3>>& queries) {
    const long long INF = 1000000000000LL;
    vector<vector<long long>> d(n, vector<long long>(n, INF));
    for (int i = 0; i < n; i++) d[i][i] = 0;
    for (const auto& [u, v, w] : flights) d[u - 1][v - 1] = min<long long>(d[u - 1][v - 1], w);
    vector<vector<int>> waiting(n + 1);
    for (int i = 0; i < (int)queries.size(); i++) waiting[max(0, queries[i][2] - 1)].push_back(i);
    vector<long long> answers(queries.size());
    for (int t = 0; t <= n; t++) {
        if (t > 0) {
            int k = t - 1;  // viz: open
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
        }
        for (int i : waiting[t]) {
            long long x = d[queries[i][0] - 1][queries[i][1] - 1];
            answers[i] = x < INF ? x : -1;  // viz: answer
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> flights(m), queries(q);
    for (auto& f : flights) cin >> f[0] >> f[1] >> f[2];
    for (auto& x : queries) cin >> x[0] >> x[1] >> x[2];
    for (long long x : passFares(n, flights, queries)) cout << x << '\n';
    return 0;
}
