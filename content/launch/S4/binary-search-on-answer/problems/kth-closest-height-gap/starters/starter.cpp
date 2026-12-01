#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> h(n);
    for (auto& v : h) cin >> v;
    // TODO: the k-th smallest gap |h[i] - h[j]| over all pairs i < j
    long long ans = 0;
    cout << ans << '\n';
    return 0;
}
