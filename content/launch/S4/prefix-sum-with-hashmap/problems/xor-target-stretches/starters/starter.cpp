#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> a(n);   // a[0..n-1], the codes of bulbs 1..n
    for (auto &v : a) cin >> v;
    long long ans = 0;
    // TODO: count the stretches whose XOR is x
    cout << ans << "\n";
    return 0;
}
