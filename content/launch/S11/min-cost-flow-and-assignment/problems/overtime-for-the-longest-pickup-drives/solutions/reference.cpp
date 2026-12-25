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

// t[i][j] is the minutes if driver i picks up actor j.
long long leastOvertime(int n, int k, const vector<vector<int>>& t) {
    set<int> limits{0};
    for (auto& row : t) limits.insert(row.begin(), row.end());
    long long best = 1000000000;
    for (int limit : limits) {
        vector<vector<int>> a = t;
        for (auto& row : a)
            for (int& x : row) x = x > limit ? x - limit : 0;
        vector<long long> u, v;
        vector<int> p;
        hungarian(n, n, a, u, v, p);
        long long bill = (long long)k * limit - v[0];
        best = std::min(best, bill);  // viz: cut
    }
    return best;
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<vector<int>> t(n, vector<int>(n));
    for (auto& row : t)
        for (int& x : row) cin >> x;
    cout << leastOvertime(n, k, t) << '\n';
    return 0;
}
