#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n + 1, 0);   // a[1..n]
    for (int i = 1; i <= n; i++) cin >> a[i];
    long long ans = 0;
    // TODO: count the stretches with as many odd readings as even readings
    cout << ans << "\n";
    return 0;
}
