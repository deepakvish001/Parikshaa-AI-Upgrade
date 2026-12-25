#include <bits/stdc++.h>
using namespace std;

int fewestFlights(int n, const vector<array<int, 3>>& flights, long long budget, int k) {
    const long long INF = LLONG_MAX / 4;
    vector<long long> before(n + 1, INF), now;
    before[1] = 0;
    for (int used = 1; used <= k; used++) {
        now = before;
        for (const auto& [u, v, w] : flights) {
            if (before[u] < INF && before[u] + w < now[v]) {
                now[v] = before[u] + w;  // viz: better
            }
        }
        if (now[n] < INF && now[n] <= budget) return used;
        before = now;
    }
    return -1;
}

int main() {
    int n, m, k;
    long long budget;
    cin >> n >> m >> budget >> k;
    vector<array<int, 3>> flights(m);
    for (auto& f : flights) cin >> f[0] >> f[1] >> f[2];
    cout << fewestFlights(n, flights, budget, k) << '\n';
    return 0;
}
