#include <bits/stdc++.h>
using namespace std;

// Arrays are indexed 1..n; par and road are used from 2. Return {p, q}.
pair<long long, long long> bestCooperative(int n, int fee, const vector<int>& crates, const vector<int>& staff,
                                           const vector<int>& par, const vector<int>& road) {
    long long p = 0, q = 1;
    vector<long long> value(n + 1), got(n + 1), cost(n + 1);
    while (true) {
        for (int i = 1; i <= n; i++) {
            value[i] = q * crates[i] - p * staff[i];
            got[i] = crates[i];
            cost[i] = staff[i];
        }
        long long best = LLONG_MIN;
        int at = 0;
        for (int v = n; v >= 1; v--) {
            if (value[v] > best) {
                best = value[v], at = v;  // viz: top
            }
            if (v > 1) {
                long long gain = value[v] - p * road[v];
                if (gain > 0) {
                    int u = par[v];
                    value[u] += gain;  // viz: join
                    got[u] += got[v];
                    cost[u] += cost[v] + road[v];
                }
            }
        }
        if (best - p * fee <= 0) return {p, q};
        long long a = got[at], b = cost[at] + fee;
        long long g = std::__gcd(a, b);
        p = a / g, q = b / g;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, fee;
    cin >> n >> fee;
    vector<int> crates(n + 1), staff(n + 1), par(n + 1), road(n + 1);
    for (int i = 1; i <= n; i++) cin >> crates[i];
    for (int i = 1; i <= n; i++) cin >> staff[i];
    for (int i = 2; i <= n; i++) cin >> par[i];
    for (int i = 2; i <= n; i++) cin >> road[i];
    auto [p, q] = bestCooperative(n, fee, crates, staff, par, road);
    cout << p << ' ' << q << '\n';
    return 0;
}
