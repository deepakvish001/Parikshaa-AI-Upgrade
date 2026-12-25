#include <bits/stdc++.h>
using namespace std;

array<long long, 4> gridReport(int n, const vector<array<int, 3>>& lines) {
    const long long INF = LLONG_MAX / 4;
    vector<long long> low(n + 1, INF);
    low[1] = 0;
    for (int round = 1; round < n; round++) {
        bool changed = false;
        for (const auto& [u, v, w] : lines) {
            if (low[u] < INF && low[u] + w < low[v]) {
                low[v] = low[u] + w;
                changed = true;
            }
        }
        if (!changed) break;
    }
    vector<vector<int>> out(n + 1);
    vector<char> bad(n + 1, 0);
    vector<int> queue;
    for (const auto& [u, v, w] : lines) {
        out[u].push_back(v);
        if (low[u] < INF && low[u] + w < low[v] && !bad[v]) {
            bad[v] = 1;  // viz: seed
            queue.push_back(v);
        }
    }
    for (size_t head = 0; head < queue.size(); head++) {
        for (int y : out[queue[head]]) {
            if (!bad[y]) {
                bad[y] = 1;  // viz: spread
                queue.push_back(y);
            }
        }
    }
    long long dark = 0, priced = 0;
    int total = 0;
    for (int v = 1; v <= n; v++) {
        if (low[v] >= INF) dark++;
        else if (!bad[v]) priced++, total += low[v];
    }
    return {dark, n - dark - priced, priced, total};
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> lines(m);
    for (auto& l : lines) cin >> l[0] >> l[1] >> l[2];
    auto r = gridReport(n, lines);
    cout << r[0] << ' ' << r[1] << ' ' << r[2] << ' ' << r[3] << '\n';
    return 0;
}
