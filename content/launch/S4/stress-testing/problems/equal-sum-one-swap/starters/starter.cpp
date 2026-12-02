#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    string ans = "0 0";   // TODO: a pair "i j" whose swap makes the totals equal, or -1
    cout << ans << '\n';
    return 0;
}
