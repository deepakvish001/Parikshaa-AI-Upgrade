#include <bits/stdc++.h>
using namespace std;

// Bug: finds the last booking that started by minute t and prints it without checking its end.
// When t falls in the free gap after that booking, the tractor is free, but this prints the booking.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> s(n), d(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> d[i];
    string out;
    while (q--) {
        int t;
        cin >> t;
        int lo = 0, hi = n - 1, idx = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (s[mid] <= t) {
                idx = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        out += to_string(idx + 1);
        out += '\n';
    }
    cout << out;
    return 0;
}
