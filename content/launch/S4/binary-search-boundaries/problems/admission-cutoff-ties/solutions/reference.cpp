#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);   // a[0..n-1], non-increasing
    for (int i = 0; i < n; i++) cin >> a[i];
    string out;
    while (q--) {
        int k;
        cin >> k;
        int cut = a[k - 1];   // viz: cutoff
        // first true of "a[i] <= cut": the first rank that has the cutoff score
        int lo = 0, hi = n - 1, first = k - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= cut) {
                first = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        // last true of "a[i] >= cut": the last rank that has the cutoff score
        lo = 0;
        hi = n - 1;
        int last = k - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= cut) {
                last = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        int tied = last - first + 1;
        out += to_string(cut) + " " + to_string(tied) + "\n";   // viz: answer
    }
    cout << out;
    return 0;
}
