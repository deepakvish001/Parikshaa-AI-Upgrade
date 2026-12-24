#include <bits/stdc++.h>
using namespace std;

vector<int> helpedPairs(int n, const vector<array<int, 3>>& lines, const vector<array<int, 3>>& proposals) {
    const long long INF = 1000000000000LL;
    vector<vector<long long>> d(n, vector<long long>(n, INF));
    for (int i = 0; i < n; i++) d[i][i] = 0;
    for (const auto& [u, v, w] : lines)
        if (u != v && w < d[u - 1][v - 1]) d[u - 1][v - 1] = d[v - 1][u - 1] = w;
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
    vector<int> answers;
    for (const auto& [a, b, w] : proposals) {
        int helped = 0;
        for (int x = 0; x < n; x++)
            for (int y = x + 1; y < n; y++) {
                long long through = min(d[x][a - 1] + w + d[b - 1][y], d[x][b - 1] + w + d[a - 1][y]);
                if (through <= d[x][y] && through < INF) {
                    helped++;  // viz: gain
                }
            }
        answers.push_back(helped);  // viz: done
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> lines(m), proposals(q);
    for (auto& l : lines) cin >> l[0] >> l[1] >> l[2];
    for (auto& p : proposals) cin >> p[0] >> p[1] >> p[2];
    for (int x : helpedPairs(n, lines, proposals)) cout << x << '\n';
    return 0;
}
