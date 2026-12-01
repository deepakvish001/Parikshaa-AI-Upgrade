#include <bits/stdc++.h>
using namespace std;

// Mistake: the pass loop runs for p = 1 while p < k, which is only k - 1 passes. With k = 1
// it does no pass at all.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    for (int p = 1; p < k; p++) {
        for (int j = 0; j + 1 < n; j++) {
            if (a[j] > a[j + 1]) swap(a[j], a[j + 1]);
        }
    }
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
