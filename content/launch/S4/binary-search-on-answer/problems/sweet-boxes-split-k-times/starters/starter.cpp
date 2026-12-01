#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long ans = 0;
    // TODO: the smallest possible size of the largest box after at most k splits
    cout << ans << '\n';
    return 0;
}
