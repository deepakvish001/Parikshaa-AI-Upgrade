#include <bits/stdc++.h>
using namespace std;

// Mistake: moves the left end while x[r] - x[l] >= d, so 2 tents exactly d km apart are
// treated as too far. "At most d" includes d. On 1 2 3 4 7 with d = 3 it prints 2 instead of 4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    int l = 0;
    long long ans = 0;
    for (int r = 0; r < n; r++) {
        while (l < r && x[r] - x[l] >= d) l++;
        long long m = r - l;
        ans += m * (m - 1) / 2;
    }
    cout << ans << "\n";
    return 0;
}
