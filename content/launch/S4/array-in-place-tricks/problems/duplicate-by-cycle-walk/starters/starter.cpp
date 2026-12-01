#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);   // a[0..n], every value in 1..n
    for (int i = 0; i <= n; i++) cin >> a[i];
    int ans = 0;   // TODO: the token number that appears more than once
    cout << ans << '\n';
    return 0;
}
