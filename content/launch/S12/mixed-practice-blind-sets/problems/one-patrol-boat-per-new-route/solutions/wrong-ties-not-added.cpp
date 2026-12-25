#include <bits/stdc++.h>
using namespace std;

// a[i] is the treasury of island i + 1. Return {score, sets} after every route.
vector<pair<long long, long long>> patrolReport(const vector<int>& a, const vector<pair<int, int>>& routes) {
    const long long mod = 1000000007;
    int n = a.size();
    vector<int> root(n), low(a), many(n, 1), ring(n, 0);
    for (int i = 0; i < n; i++) root[i] = i;
    auto top = [&](int x) {
        while (root[x] != x) {
            root[x] = root[root[x]];
            x = root[x];
        }
        return x;
    };
    auto inverse = [&](long long value) {
        long long result = 1;
        for (long long e = mod - 2; e > 0; e >>= 1) {
            if (e & 1) result = result * value % mod;
            value = value * value % mod;
        }
        return result;
    };
    long long score = 0, ways = 1;
    vector<pair<long long, long long>> answer;
    for (auto [u, v] : routes) {
        int x = top(u - 1), y = top(v - 1);
        for (int side = 0; side < (x == y ? 1 : 2); side++) {
            int r = side == 0 ? x : y;
            if (ring[r]) continue;
            score += low[r];
            ways = ways * inverse(many[r]) % mod;
        }
        if (x == y) {
            ring[x] = 1;
        } else {
            root[y] = x;
            ring[x] |= ring[y];
            if (low[y] < low[x]) {
                low[x] = low[y];
                many[x] = many[y];
            } else if (low[y] == low[x]) {
                many[x] = max(many[x], many[y]);
            }
        }
        if (!ring[x]) {
            score -= low[x];
            ways = ways * many[x] % mod;
        }
        answer.push_back({score, ways});  // viz: route
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n);
    for (int& value : a) cin >> value;
    vector<pair<int, int>> routes(m);
    for (auto& [u, v] : routes) cin >> u >> v;
    for (auto [score, ways] : patrolReport(a, routes)) cout << score << ' ' << ways << '\n';
    return 0;
}
