#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    // For each site r as the farthest tent, l is the first site within d of it.
    // The other 2 tents are any 2 of the m = r - l sites l..r - 1.
    int l = 0;
    long long ans = 0;
    for (int r = 0; r < n; r++) {
        while (x[r] - x[l] > d) {
            l++;  // viz: move
        }
        long long m = r - l;
        ans += m * (m - 1) / 2;  // viz: add
    }
    cout << ans << "\n";
    return 0;
}
