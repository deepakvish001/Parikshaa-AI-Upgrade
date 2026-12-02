#include <bits/stdc++.h>
using namespace std;

// Mistake: moves i to the wrong side and groups by a[i] + i. That key matches pairs that fall by
// 1 per place (a[j] - a[i] == i - j), not pairs that rise by 1 per place.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    map<long long, long long> seen;
    long long ans = 0;
    for (int i = 1; i <= n; i++) {
        long long h;
        cin >> h;
        long long key = h + i;
        ans += seen[key];
        seen[key]++;
    }
    cout << ans << "\n";
    return 0;
}
