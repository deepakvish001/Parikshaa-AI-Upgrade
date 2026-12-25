#include <bits/stdc++.h>
using namespace std;

// w[0..n-1] are the past counts of the joints. Return the least bill or -1.
long long leastChecks(int n, int h, const vector<int>& w) {
    if (n > (1 << h)) return -1;
    vector<long long> before(n + 1, 0);
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + w[i];
    const long long BIG = 1LL << 60;
    vector<vector<long long>> old(n, vector<long long>(n, BIG));
    for (int i = 0; i < n; i++) old[i][i] = 0;
    for (int depth = 1; depth <= min(h, n - 1); depth++) {
        int half = 1 << (depth - 1);
        vector<vector<long long>> cur(n, vector<long long>(n, BIG));
        vector<vector<int>> cut(n, vector<int>(n, 0));
        for (int i = 0; i < n; i++) cur[i][i] = 0, cut[i][i] = i;
        for (int size = 2; size <= min(2 * half, n); size++) {
            for (int i = 0; i + size <= n; i++) {
                int j = i + size - 1;
                int low = max(cut[i][j - 1], j - half);
                int high = min({cut[i + 1][j], i + half - 1, j - 1});
                long long best = BIG;
                int where = low;
                for (int k = low; k <= high; k++) {
                    long long total = old[i][k] + old[k + 1][j];
                    if (total < best) best = total, where = k;
                }
                cur[i][j] = best + before[j + 1] - before[i];  // viz: block
                cut[i][j] = where;
            }
        }
        old.swap(cur);
    }
    return old[0][n - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, h;
    cin >> n >> h;
    vector<int> w(n);
    for (int& v : w) cin >> v;
    cout << leastChecks(n, h, w) << '\n';
    return 0;
}
