#include <bits/stdc++.h>
using namespace std;

// Right search, slow check: for every probe it walks the whole upper half and adds the cost mark by mark
// (with a cap), O(n) per probe. 10^4 budgets, about 45 probes each, 5 * 10^4 marks: about 2 * 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    sort(a.begin(), a.end());
    int h = (n + 1) / 2;
    string out;
    for (int t = 0; t < q; t++) {
        long long k;
        cin >> k;
        long long lo = a[n / 2], hi = a[n - 1] + k / h, ans = lo;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            long long cost = 0;
            for (int i = n / 2; i < n && cost <= k; i++)
                if (a[i] < mid) cost += mid - a[i];
            if (cost <= k) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
