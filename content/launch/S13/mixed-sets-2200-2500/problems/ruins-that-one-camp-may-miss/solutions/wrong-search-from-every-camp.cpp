#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<vector<int>> beside(n + 1);
    for (int i = 1; i < n; i++) {
        int u, v;
        cin >> u >> v;
        beside[u].push_back(v);
        beside[v].push_back(u);
    }
    while (q--) {
        int k;
        cin >> k;
        vector<int> helpers(n + 1, 0);
        for (int i = 0; i < k; i++) {
            int c, r;
            cin >> c >> r;
            vector<array<int, 3>> line = {{c, 0, 0}};
            for (size_t h = 0; h < line.size(); h++) {
                auto [u, from, away] = line[h];
                helpers[u]++;
                if (away == r) continue;
                for (int v : beside[u]) {
                    if (v != from) line.push_back({v, u, away + 1});
                }
            }
        }
        int safe = 0;
        for (int u = 1; u <= n; u++) safe += helpers[u] >= k - 1;
        cout << safe << '\n';
    }
    return 0;
}
