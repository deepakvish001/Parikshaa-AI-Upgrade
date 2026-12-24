#include <bits/stdc++.h>
using namespace std;

vector<pair<long long, long long>> stormReport(int n, const vector<array<int, 3>>& lines, const vector<int>& failed) {
    const long long INF = 1000000000000LL;
    vector<vector<long long>> d(n, vector<long long>(n, INF));
    for (int i = 0; i < n; i++) d[i][i] = 0;
    vector<char> down(lines.size() + 1, 0);
    for (int e : failed) down[e] = 1;
    for (int i = 0; i < (int)lines.size(); i++) {
        auto [u, v, w] = lines[i];
        if (!down[i + 1] && u != v && w < d[u - 1][v - 1]) d[u - 1][v - 1] = d[v - 1][u - 1] = w;
    }
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
    vector<pair<long long, long long>> report;
    for (int t = (int)failed.size() - 1; t >= 0; t--) {
        {
            auto [p, r, c] = lines[failed[t] - 1];
            vector<long long> a = d[p - 1], b = d[r - 1];
            for (int x = 0; x < n; x++)
                for (int y = 0; y < n; y++) d[x][y] = min({d[x][y], a[x] + c + b[y], b[x] + c + a[y]});
        }
        long long cut = 0, total = 0;
        for (int x = 0; x < n; x++)
            for (int y = x + 1; y < n; y++) {
                if (d[x][y] >= INF) cut++;
                else total += d[x][y];
            }
        report.push_back({cut, total});  // viz: count
        auto [u, v, w] = lines[failed[t] - 1];
        vector<long long> a = d[u - 1], b = d[v - 1];
        for (int x = 0; x < n; x++) {
            for (int y = 0; y < n; y++) d[x][y] = min({d[x][y], a[x] + w + b[y], b[x] + w + a[y]});  // viz: repair
        }
    }
    reverse(report.begin(), report.end());
    return report;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> lines(m);
    for (auto& l : lines) cin >> l[0] >> l[1] >> l[2];
    vector<int> failed(q);
    for (int& e : failed) cin >> e;
    for (const auto& [cut, total] : stormReport(n, lines, failed)) cout << cut << ' ' << total << '\n';
    return 0;
}
