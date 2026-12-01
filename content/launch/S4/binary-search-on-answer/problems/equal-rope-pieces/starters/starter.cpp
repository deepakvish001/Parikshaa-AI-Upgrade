#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> L(n);
    for (auto& x : L) cin >> x;
    long long ans = 0;
    // TODO: the largest whole length x that gives at least k pieces (0 if none)
    cout << ans << '\n';
    return 0;
}
