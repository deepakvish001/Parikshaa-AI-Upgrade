#include <bits/stdc++.h>
using namespace std;

// Bug: the swap loop stops only when a[i] is already home (a[i] == i + 1). When the label v has a copy
// waiting at its home index, the swap exchanges 2 equal numbers, nothing changes, and the loop never ends.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = 0; i < n; i++) {
        while (a[i] >= 1 && a[i] <= n && a[i] != i + 1) {
            int v = a[i];
            int j = v - 1;
            a[i] = a[j];
            a[j] = v;
        }
    }
    int ans = n + 1;
    for (int i = 0; i < n; i++) {
        if (a[i] != i + 1) {
            ans = i + 1;
            break;
        }
    }
    cout << ans << '\n';
    return 0;
}
