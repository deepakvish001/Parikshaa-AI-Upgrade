#include <bits/stdc++.h>
using namespace std;

// Bug: tries only the cuts 1..n-1, as if both parts had to be non-empty. An all-red or an
// all-green strip (cut n or cut 0) is never considered, and for n = 1 the loop is empty.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        vector<int> pre(n + 1, 0);
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + (s[i] == '1');
        int ones = pre[n], best = n;
        for (int c = 1; c <= n - 1; c++) {
            int cost = pre[c] + (n - c) - (ones - pre[c]);
            best = min(best, cost);
        }
        cout << best << '\n';
    }
    return 0;
}
