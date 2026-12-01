#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): a correct DP. cost[j][u] = the least money for exactly j props with
// exactly u cards among the props seen so far. That is n * n * k steps: hopeless for 5 * 10^4.
int mostProps(const vector<long long>& full, const vector<long long>& card, int k, long long budget) {
    int n = full.size();
    const long long INF = LLONG_MAX / 4;
    vector<vector<long long>> cost(n + 1, vector<long long>(k + 1, INF));
    cost[0][0] = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i; j >= 0; j--) {
            for (int u = k; u >= 0; u--) {
                if (cost[j][u] >= INF) continue;
                cost[j + 1][u] = min(cost[j + 1][u], cost[j][u] + full[i]);
                if (u + 1 <= k) cost[j + 1][u + 1] = min(cost[j + 1][u + 1], cost[j][u] + card[i]);
            }
        }
    }
    int best = 0;
    for (int j = 0; j <= n; j++)
        for (int u = 0; u <= k; u++)
            if (cost[j][u] <= budget) best = j;
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        long long m;
        cin >> n >> k >> m;
        vector<long long> full(n), card(n);
        for (int j = 0; j < n; j++) cin >> full[j] >> card[j];
        out += to_string(mostProps(full, card, k, m));
        out += '\n';
    }
    cout << out;
    return 0;
}
