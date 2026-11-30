#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> v(n);   // the pattern, v[0..n-1]
    for (int i = 0; i < n; i++) cin >> v[i];
    long long ans = 0;
    // TODO: the largest total of a piece of the roll (k copies of v, at least 1 strip)
    cout << ans << '\n';
    return 0;
}
