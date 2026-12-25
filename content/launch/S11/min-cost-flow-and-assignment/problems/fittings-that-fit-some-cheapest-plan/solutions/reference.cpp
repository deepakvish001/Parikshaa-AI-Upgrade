#include <bits/stdc++.h>
using namespace std;

void hungarian(int n, int m, const vector<vector<int>>& a, vector<long long>& u, vector<long long>& v, vector<int>& p) {
    const long long far = (long long)1e18;
    u.assign(n + 1, 0);
    v.assign(m + 1, 0);
    p.assign(m + 1, 0);
    vector<int> way(m + 1, 0);
    for (int i = 1; i <= n; i++) {
        p[0] = i;
        int j0 = 0;
        vector<long long> low(m + 1, far);
        vector<char> used(m + 1, 0);
        do {
            used[j0] = 1;
            int i0 = p[j0], j1 = 0;
            long long delta = far;
            for (int j = 1; j <= m; j++) {
                if (used[j]) continue;
                long long cur = a[i0 - 1][j - 1] - u[i0] - v[j];
                if (cur < low[j]) { low[j] = cur; way[j] = j0; }
                if (low[j] < delta) { delta = low[j]; j1 = j; }
            }
            for (int j = 0; j <= m; j++) {
                if (used[j]) { u[p[j]] += delta; v[j] -= delta; }
                else low[j] -= delta;
            }
            j0 = j1;
        } while (p[j0] != 0);
        while (j0) {
            int j1 = way[j0];
            p[j0] = p[j1];
            j0 = j1;
        }
    }
}

// cost[i][j] is the minutes to alter dress j for dancer i.
int fittingPairs(int n, const vector<vector<int>>& cost) {
    vector<long long> u, v;
    vector<int> p;
    hungarian(n, n, cost, u, v, p);
    vector<int> holder(n);
    for (int j = 0; j < n; j++) holder[j] = p[j + 1] - 1;
    auto tight = [&](int i, int j) { return cost[i][j] == u[i + 1] + v[j + 1]; };
    vector<vector<char>> reach(n, vector<char>(n, 0));
    for (int start = 0; start < n; start++) {
        reach[start][start] = 1;
        vector<int> stack{start};
        while (!stack.empty()) {
            int i = stack.back();
            stack.pop_back();
            for (int j = 0; j < n; j++) {
                int k = holder[j];
                if (tight(i, j) && !reach[start][k]) {
                    reach[start][k] = 1;
                    stack.push_back(k);
                }
            }
        }
    }
    int total = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (tight(i, j) && reach[holder[j]][i])
                total++;  // viz: pair
    return total;
}

int main() {
    int n;
    cin >> n;
    vector<vector<int>> cost(n, vector<int>(n));
    for (auto& row : cost)
        for (int& x : row) cin >> x;
    cout << fittingPairs(n, cost) << '\n';
    return 0;
}
