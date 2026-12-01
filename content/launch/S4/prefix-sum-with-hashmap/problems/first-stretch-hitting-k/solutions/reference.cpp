#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n + 1, 0);   // a[1..n]; a[0] is not a day
    for (int i = 1; i <= n; i++) cin >> a[i];
    // last[v] = the LAST day index d (0..r-1) with pre[d] == v; pre[0] = 0 belongs to day 0
    unordered_map<long long, int> last;
    last.reserve(2 * n + 2);
    last[0] = 0;
    long long pre = 0;
    for (int r = 1; r <= n; r++) {
        pre += a[r];
        long long need = pre - k;   // viz: day
        auto it = last.find(need);
        if (it != last.end()) {
            int l = it->second + 1;
            cout << l << " " << r << "\n";   // viz: found
            return 0;
        }
        last[pre] = r;   // store AFTER the lookup, so a stretch is never empty
    }
    cout << -1 << "\n";
    return 0;
}
