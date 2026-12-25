#include <bits/stdc++.h>
using namespace std;

// size[0..n-1] are the piece lengths. Return the least welding cost.
long long leastWelding(int n, int m, const vector<int>& size) {
    vector<long long> before(n + 1, 0);
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + size[i];
    vector<vector<long long>> block(n, vector<long long>(n, 0));
    vector<vector<int>> cut(n, vector<int>(n, 0));
    for (int i = 0; i < n; i++) cut[i][i] = i;
    for (int i = n - 2; i >= 0; i--) {
        for (int j = i + 1; j < n; j++) {
            int low = cut[i][j - 1];
            int high = min(cut[i + 1][j], j - 1);
            long long best = LLONG_MAX;
            int where = low;
            for (int k = low; k <= high; k++) {
                long long total = block[i][k] + block[k + 1][j];
                if (total < best) best = total, where = k;
            }
            block[i][j] = best + before[j + 1] - before[i];  // viz: block
            cut[i][j] = where;
        }
    }
    vector<long long> old(n + 1, 0);
    for (int j = 1; j <= n; j++) old[j] = block[0][j - 1];
    vector<int> last(n + 2, 0);
    for (int t = 2; t <= m; t++) {
        vector<long long> cur(n + 1, 0);
        vector<int> now(n + 2, 0);
        now[n + 1] = n - 1;
        for (int j = n; j >= t; j--) {
            int low = max(last[j], t - 1);
            int high = min(now[j + 1], j - 1);
            long long best = LLONG_MAX;
            int where = low;
            for (int i = low; i <= high; i++) {
                long long total = old[i] + block[i][j - 1];
                if (total < best) best = total, where = i;
            }
            cur[j] = best;
            now[j] = where;
        }
        old.swap(cur);
        last.swap(now);
    }
    return old[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> size(n);
    for (int& v : size) cin >> v;
    cout << leastWelding(n, m, size) << '\n';
    return 0;
}
