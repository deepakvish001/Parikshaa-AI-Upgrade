#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long p;
    cin >> n >> p;
    vector<long long> a(n);   // a[0..n-1]: the earnings of days 1..n
    for (int i = 0; i < n; i++) cin >> a[i];
    long long ans = 0;   // TODO: the length of the shortest stretch to give away, 0 or -1
    cout << ans << '\n';
    return 0;
}
