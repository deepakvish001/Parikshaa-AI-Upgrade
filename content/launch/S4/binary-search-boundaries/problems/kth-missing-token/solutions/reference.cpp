#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Before a[i] (0-based) there are a[i] - 1 smaller positive numbers; i of them are used,
    // so miss(i) = a[i] - i - 1 of them are free. miss(i) never goes down as i grows.
    string out;
    while (q--) {
        long long k;
        cin >> k;
        // First true of miss(i) >= k: the first used number with at least k free numbers before it.
        // If there is none, all n used numbers come before the answer: the default is n.
        int lo = 0, hi = n - 1, ans = n;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] - mid - 1 >= k) {
                ans = mid;   // viz: first
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        // Exactly ans used numbers are smaller than the answer, so the answer is k + ans.
        out += to_string(k + ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
