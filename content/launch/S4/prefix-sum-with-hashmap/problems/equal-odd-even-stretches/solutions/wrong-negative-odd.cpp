#include <bits/stdc++.h>
using namespace std;

// Bug: tests "odd" with a[i] % 2 == 1. In C++ a negative odd number gives -1 (-7 % 2 == -1),
// so every negative odd reading is counted as even.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<int, long long> cnt;
    cnt[0] = 1;
    int bal = 0;
    long long ans = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        bal += (x % 2 == 1) ? 1 : -1;
        ans += cnt[bal];
        cnt[bal]++;
    }
    cout << ans << "\n";
    return 0;
}
