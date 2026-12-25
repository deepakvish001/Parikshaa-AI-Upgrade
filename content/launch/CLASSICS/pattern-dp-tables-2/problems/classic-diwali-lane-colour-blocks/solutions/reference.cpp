#include <bits/stdc++.h>
using namespace std;

// Return the smallest cost for exactly t blocks, or -1.
long long minCost(int t, const vector<int>& colour, const vector<vector<long long>>& cost) {
    int n = colour.size(), m = cost[0].size();
    const long long none = 1000000000LL;
    vector<vector<long long>> best(t + 1, vector<long long>(m, none));
    for (int i = 0; i < n; i++) {
        vector<vector<long long>> after(t + 1, vector<long long>(m, none));
        for (int g = 1; g <= t; g++) {
            long long top = none, second = none;
            int where = -1;
            for (int c = 0; c < m; c++) {
                long long v = best[g - 1][c];
                if (v < top) {
                    second = top;
                    top = v;
                    where = c;
                } else if (v < second) {
                    second = v;
                }
            }
            for (int c = 0; c < m; c++) {
                if (colour[i] && colour[i] != c + 1) continue;
                long long price = colour[i] ? 0 : cost[i][c];
                long long fresh = c == where ? second : top;
                if (i == 0) fresh = g == 1 ? 0 : none;
                after[g][c] = min(none, min(best[g][c], fresh) + price);
            }
        }
        best = after;  // viz: house
    }
    long long answer = *min_element(best[t].begin(), best[t].end());
    return answer >= none ? -1 : answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, t;
    cin >> n >> m >> t;
    vector<int> colour(n);
    for (auto& c : colour) cin >> c;
    vector<vector<long long>> cost(n, vector<long long>(m));
    for (auto& row : cost)
        for (auto& v : row) cin >> v;
    cout << minCost(t, colour, cost) << '\n';
    return 0;
}
