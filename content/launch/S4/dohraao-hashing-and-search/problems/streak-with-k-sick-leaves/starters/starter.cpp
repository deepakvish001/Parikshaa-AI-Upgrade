#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> days(n);   // present days, as written
    for (auto &x : days) cin >> x;
    long long ans = 0;
    // TODO: the longest run of consecutive present days with at most k certificates
    cout << ans << '\n';
    return 0;
}
