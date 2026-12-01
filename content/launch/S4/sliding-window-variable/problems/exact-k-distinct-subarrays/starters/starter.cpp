#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);   // a[0..n-1], the pass ids in log order
    for (int i = 0; i < n; i++) cin >> a[i];
    long long ans = 0;
    // TODO: count the blocks with exactly k different ids
    cout << ans << '\n';
    return 0;
}
