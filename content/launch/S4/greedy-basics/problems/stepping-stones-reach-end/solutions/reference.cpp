#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    // reach = the farthest stone we know we can stand on. Every stone up to reach is reachable too.
    // i + a[i] can be about 10^9 + 2 * 10^5: it fits in an int, but long long costs nothing here.
    long long reach = 1;  // viz: start
    // Only a stone we can stand on (i <= reach) may push reach further. Stop once the last stone is in reach.
    for (int i = 1; i <= reach && reach < n; i++) {
        long long far = i + a[i];  // viz: look
        if (far > reach) {
            reach = far;  // viz: grow
        }
    }
    if (reach >= n) cout << "YES\n";
    else cout << reach << "\n";
    return 0;
}
