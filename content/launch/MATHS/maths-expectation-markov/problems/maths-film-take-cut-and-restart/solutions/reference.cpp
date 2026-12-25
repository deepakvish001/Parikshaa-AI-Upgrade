#include <bits/stdc++.h>
using namespace std;

// t[v] is the filming time from mark v (t[0] unused); path i goes from a[i] to b[i]. Return the least expected minutes.
double takeMinutes(int n, int r, const vector<int>& t, const vector<int>& a, const vector<int>& b) {
    vector<vector<int>> out(n + 1);
    for (size_t i = 0; i < a.size(); i++) out[a[i]].push_back(b[i]);
    vector<double> cost(n + 1, 0.0), good(n + 1, 0.0);
    double best = HUGE_VAL;
    while (true) {
        cost[n] = 0.0;
        good[n] = 1.0;
        for (int v = n - 1; v >= 1; v--) {
            double spend = r, chance = 0.0;
            if (!out[v].empty()) {
                double sum = 0.0, wins = 0.0;
                for (int u : out[v]) {
                    sum += cost[u];
                    wins += good[u];
                }
                spend = t[v] + sum / out[v].size();
                chance = wins / out[v].size();
                if (v > 1 && best < HUGE_VAL && spend - r >= chance * best) {
                    spend = r;
                    chance = 0.0;
                }
            }
            cost[v] = spend, good[v] = chance;  // viz: mark
        }
        double value = cost[1] / good[1];
        if (value >= best * (1 - 1e-12)) return best;
        best = value;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, r;
    cin >> n >> m >> r;
    vector<int> t(n + 1, 0), a(m), b(m);
    for (int v = 1; v < n; v++) cin >> t[v];
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    printf("%.6f\n", takeMinutes(n, r, t, a, b));
    return 0;
}
