#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L, R;
    cin >> n >> L >> R;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    // For the stretches that END on day i:
    //   run_r = how many have every price <= R  (peak <= R): the length of the run of prices <= R
    //   run_l = how many have every price <  L  (peak <  L): the length of the run of prices <  L
    // A stretch has its peak in [L, R] exactly when its peak is <= R but not < L.
    // The count reaches n * (n + 1) / 2 = 2 * 10^10: long long.
    long long run_r = 0, run_l = 0, count = 0;
    for (int i = 0; i < n; i++) {
        run_r = (a[i] <= R) ? run_r + 1 : 0;
        run_l = (a[i] < L) ? run_l + 1 : 0;
        count += run_r - run_l;  // viz: end
    }
    cout << count << "\n";
    return 0;
}
