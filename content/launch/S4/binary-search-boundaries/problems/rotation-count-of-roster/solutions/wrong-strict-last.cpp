#include <bits/stdc++.h>
using namespace std;

// Mistake: the condition is a[mid] < last (strict) and the answer starts at 0. The last number itself is never
// true, so when the smallest number is the last one (k = n - 1) nothing is true and it prints 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int& v : a) cin >> v;
        int last = a[n - 1];
        int ans = 0;
        int lo = 0, hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < last) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        out += to_string(ans) + "\n";
    }
    cout << out;
    return 0;
}
