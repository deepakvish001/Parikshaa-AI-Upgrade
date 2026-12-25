#include <bits/stdc++.h>
using namespace std;

// par[i] is the boss of post i (posts from 1). a and b are 0-based. Return {p, q}.
pair<long long, long long> bestTeam(int n, const vector<int>& par, const vector<int>& a, const vector<int>& b) {
    long long p = 0, q = 1;
    vector<long long> sum(n), cases(n), people(n), cost(n), costA(n), costB(n);
    for (int round = 0;; round++) {
        if (round == 2) return {p, q};
        for (int i = 0; i < n; i++) {
            sum[i] = a[i] * q - b[i] * p;
            cases[i] = a[i];
            people[i] = b[i];
            cost[i] = LLONG_MAX;
        }
        long long h = 0, ha = 0, hb = 1;
        for (int v = n - 1; v >= 0; v--) {
            bool leaf = cost[v] == LLONG_MAX;
            h = leaf ? sum[v] : sum[v] - cost[v];
            ha = leaf ? cases[v] : cases[v] - costA[v];
            hb = leaf ? people[v] : people[v] - costB[v];
            if (v == 0) break;
            int u = par[v + 1] - 1;
            long long gain = 0, ga = 0, gb = 0;
            if (sum[v] > 0) {
                gain = sum[v];
                ga = cases[v];
                gb = people[v];
                sum[u] += gain;
                cases[u] += ga;
                people[u] += gb;
            }
            if (gain - h < cost[u]) {
                cost[u] = gain - h;
                costA[u] = ga - ha;
                costB[u] = gb - hb;
            }
        }
        if (h <= 0) return {p, q};  // viz: round
        long long g = __gcd(ha, hb);
        p = ha / g;
        q = hb / g;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> par(n + 1, 0), a(n), b(n);
    for (int i = 2; i <= n; i++) cin >> par[i];
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    auto [p, q] = bestTeam(n, par, a, b);
    cout << p << ' ' << q << '\n';
    return 0;
}
