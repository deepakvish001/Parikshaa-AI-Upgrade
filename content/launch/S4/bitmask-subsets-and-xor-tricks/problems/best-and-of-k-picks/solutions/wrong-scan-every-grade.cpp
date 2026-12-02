#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every grade x from 2^30 - 1 down to 0 and stops at the first x
// that at least k packets contain. That is up to 2^30 grades, each checked in O(n).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int x = (1 << 30) - 1; x >= 0; x--) {
        int cnt = 0;
        for (int v : a)
            if ((v & x) == x) cnt++;
        if (cnt >= k) {
            cout << x << '\n';
            return 0;
        }
    }
    return 0;
}
