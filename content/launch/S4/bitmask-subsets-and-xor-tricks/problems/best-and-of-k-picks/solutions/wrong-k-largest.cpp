#include <bits/stdc++.h>
using namespace std;

// Wrong: takes the k largest codes and ANDs them. A large code can share few bits with the others.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.rbegin(), a.rend());
    int ans = a[0];
    for (int i = 0; i < k; i++) ans &= a[i];
    cout << ans << '\n';
    return 0;
}
