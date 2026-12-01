#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> w(n);   // w[0..n-1], the loads from front to back
    for (int i = 0; i < n; i++) cin >> w[i];
    int ans = 0;
    // TODO: the fewest end wagons that hold exactly x tonnes, or -1
    cout << ans << '\n';
    return 0;
}
