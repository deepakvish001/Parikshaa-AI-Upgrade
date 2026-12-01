#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    int done = 0;  // viz: start
    for (int p = 1; p <= k; p++) {
        // After p - 1 passes the last p - 1 places are final, so this pass stops at index n - p.
        bool swapped = false;
        for (int j = 0; j + 1 <= n - p; j++) {
            if (a[j] > a[j + 1]) {
                swap(a[j], a[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;  // sorted: the remaining passes would change nothing
        done = p;  // viz: pass
    }
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
