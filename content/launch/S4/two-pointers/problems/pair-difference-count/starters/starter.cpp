#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> h(n);
    for (auto &x : h) cin >> x;
    long long ans = 0;
    // TODO: count the pairs i < j with |h[i] - h[j]| = k
    cout << ans << "\n";
    return 0;
}
