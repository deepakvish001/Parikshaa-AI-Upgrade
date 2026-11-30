#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);   // a[0..n-1]
    for (auto &x : a) cin >> x;
    long long ans = 0;   // TODO: the largest total of 2 blocks of days that do not share a day
    cout << ans << '\n';
    return 0;
}
