#include <bits/stdc++.h>
using namespace std;

// parent[i], t[i], c[i] describe the road of place i, for i = 2..n. Return the least total, or -1.
long long extraMinutes(int n, const vector<int>& parent, const vector<long long>& t, const vector<long long>& c) {
    vector<long long> low(n + 1, 0), high(n + 1, (long long)1e18), at(n + 1, 0);
    vector<char> hasChild(n + 1, 0);
    for (int i = n; i >= 1; i--) {
        if (!hasChild[i]) high[i] = 0;
        if (low[i] > high[i]) return -1;
        if (i > 1) {
            int p = parent[i];
            hasChild[p] = 1;
            low[p] = max(low[p], low[i] + t[i]);  // viz: up
            high[p] = min(high[p], high[i] + t[i] + c[i]);
        }
    }
    at[1] = low[1];
    long long total = 0;
    for (int i = 2; i <= n; i++) {
        int p = parent[i];
        at[i] = max(low[i], at[p] - t[i] - c[i]);
        total += at[p] - at[i] - t[i];  // viz: down
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0);
    vector<long long> t(n + 1, 0), c(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i] >> t[i] >> c[i];
    cout << extraMinutes(n, parent, t, c) << '\n';
    return 0;
}
