#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);  // 1-based: a[1..n]; every value fits in an int
    for (int i = 1; i <= n; i++) cin >> a[i];
    int ans = 0;  // 0 means "no step down": the list is non-decreasing
    for (int i = 1; i < n; i++) {
        int left = a[i], right = a[i + 1];  // viz: compare
        if (left > right) {  // strictly greater: equal neighbours are fine
            ans = i;  // viz: found
            break;  // the first step down is the answer, stop looking
        }
    }
    cout << ans << "\n";
    return 0;
}
