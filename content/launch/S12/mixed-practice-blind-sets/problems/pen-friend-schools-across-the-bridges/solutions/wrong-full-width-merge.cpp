#include <bits/stdc++.h>
using namespace std;

// Island i (2..n) has a bridge of length w[i] to island par[i] < i. Return the smallest total.
long long leastWalk(int n, int m, const vector<int>& par, const vector<int>& w) {
    int need = 2 * m;
    vector<vector<long long>> best(n + 1, vector<long long>(2, 0));
    for (int child = n; child >= 2; child--) {
        int p = par[child];
        vector<long long>& below = best[child];
        vector<long long>& above = best[p];
        int size = min<int>(need + 1, above.size() + below.size() - 1);
        vector<long long> merged(size, LLONG_MAX);
        for (int a = 0; a <= need; a++)
            for (int b = 0; b <= need; b++) {
                if (a >= (int)above.size() || b >= (int)below.size() || a + b >= size) continue;
                long long total = above[a] + below[b] + ((b & 1) ? w[child] : 0);
                if (total < merged[a + b]) merged[a + b] = total;
            }
        best[p] = merged;  // viz: join
        vector<long long>().swap(best[child]);
    }
    return best[1][need];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> par(n + 1, 0), w(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> par[i] >> w[i];
    cout << leastWalk(n, m, par, w) << '\n';
    return 0;
}
