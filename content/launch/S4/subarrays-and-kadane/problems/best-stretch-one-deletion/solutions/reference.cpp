#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // fwd[i] = best total of a block that ends at song i, nothing dropped
    // bwd[i] = best total of a block that starts at song i, nothing dropped
    vector<long long> fwd(n), bwd(n);
    fwd[0] = a[0];
    long long best = a[0];
    for (int i = 1; i < n; i++) {
        fwd[i] = max(a[i], fwd[i - 1] + a[i]);
        best = max(best, fwd[i]);   // viz: fwd
    }
    bwd[n - 1] = a[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        bwd[i] = max(a[i], bwd[i + 1] + a[i]);   // viz: bwd
    }
    // drop song i: the best block ending at i - 1 joined to the best block starting at i + 1
    for (int i = 1; i + 1 < n; i++) {
        long long joined = fwd[i - 1] + bwd[i + 1];
        best = max(best, joined);   // viz: join
    }
    cout << best << '\n';
    return 0;
}
