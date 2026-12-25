#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<long long> h(n), load(n, 0);
    for (auto& x : h) cin >> x;
    vector<vector<vector<long long>>> offers(n, vector<vector<long long>>(n));
    for (int i = 0; i < m; i++) {
        long long u, v, w;
        cin >> u >> v >> w;
        offers[u - 1][v - 1].push_back(w);
    }
    for (auto& row : offers)
        for (auto& cell : row) sort(cell.begin(), cell.end());
    long long profit = 0;
    while (true) {
        long long best = 0;
        vector<int> loop;
        auto step = [&](int j) { return h[j] * (2 * load[j] + 1); };
        auto test = [&](vector<int> way) {
            long long gain = 0;
            for (size_t k = 0; k < way.size(); k++) {
                auto& cell = offers[way[k]][way[(k + 1) % way.size()]];
                if (cell.empty()) return;
                gain += cell.back() - step(way[k]);
            }
            if (gain > best) {
                best = gain;
                loop = way;
            }
        };
        for (int a = 0; a < n; a++)
            for (int b = 0; b < n; b++) {
                if (a == b || offers[a][b].empty()) continue;
                test({a, b});
                for (int c = 0; c < n; c++)
                    if (c != a && c != b) test({a, b, c});
            }
        if (loop.empty()) break;
        profit += best;
        for (size_t k = 0; k < loop.size(); k++) {
            offers[loop[k]][loop[(k + 1) % loop.size()]].pop_back();
            load[loop[k]]++;
        }
    }
    cout << profit << '\n';
}
