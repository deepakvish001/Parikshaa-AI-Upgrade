#include <bits/stdc++.h>
using namespace std;

int fewestFlights(int n, int k, const vector<array<int, 3>>& flights) {
    vector<vector<pair<int, int>>> out(n + 1);
    for (auto& f : flights) out[f[0]].push_back({f[1], f[2]});
    vector<char> seen((n + 1) * 4 * (k + 1), 0);
    vector<array<int, 4>> queue = {{1, 0, 0, 0}};
    for (size_t h = 0; h < queue.size(); h++) {
        auto [city, last, run, steps] = queue[h];
        if (city == n) return steps;
        for (auto [v, a] : out[city]) {
            int length = a == last ? run + 1 : 1;
            int key = length <= k ? (v * 4 + a) * (k + 1) + length : -1;
            if (key >= 0 && !seen[key]) {
                seen[key] = 1;
                queue.push_back({v, a, length, steps + 1});  // viz: go
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<array<int, 3>> flights(m);
    for (auto& f : flights) cin >> f[0] >> f[1] >> f[2];
    cout << fewestFlights(n, k, flights) << '\n';
    return 0;
}
