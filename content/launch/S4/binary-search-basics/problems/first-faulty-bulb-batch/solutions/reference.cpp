#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        // Invariant: every batch left of lo is G; ans is the leftmost B seen so far (0-based), or -1.
        int lo = 0, hi = n - 1;
        int ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;  // viz: look
            if (s[mid] == 'B') {
                ans = mid;  // a B: the first B is here or to the left
                hi = mid - 1;
            } else {
                lo = mid + 1;  // a G: every batch up to mid is G
            }
        }
        out += to_string(ans >= 0 ? ans + 1 : -1);  // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
