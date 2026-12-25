#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
// a[i], b[i] belong to job i (1-based, index 0 is unused). Return the count modulo MOD.
int countBatchings(int n, const vector<int>& a, const vector<int>& b) {
    vector<long long> tree(n + 2, 0), ways(n + 1, 0);
    vector<vector<int>> waiting(n + 1);
    ways[0] = 1;
    if (a[1] <= n) waiting[a[1]].push_back(0);
    for (int i = 1; i <= n; i++) {
        for (int j : waiting[i])
            for (int k = j + 1; k <= n + 1; k += k & -k) tree[k] = (tree[k] + ways[j]) % MOD;  // viz: open
        long long total = 0;
        for (int k = i; k > 0; k &= k - 1) total += tree[k];
        for (int k = max(0, i - b[i]); k > 0; k &= k - 1) total -= tree[k];
        ways[i] = (total % MOD + MOD) % MOD;  // viz: ways
        if (i < n && i + a[i + 1] <= n) waiting[i + a[i + 1]].push_back(i);
    }
    return ways[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1), b(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int i = 1; i <= n; i++) cin >> b[i];
    cout << countBatchings(n, a, b) << '\n';
    return 0;
}
