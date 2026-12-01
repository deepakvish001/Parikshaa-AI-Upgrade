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
        cin >> n;
        vector<int> a(n);
        for (int& v : a) cin >> v;
        // a[i] <= last is false on the part that moved to the front and true from the smallest number on.
        // First true is the index of the smallest number, which is the number of turns k.
        int last = a[n - 1];
        int ans = n - 1;
        int lo = 0, hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= last) {
                ans = mid;  // viz: turned-part
                hi = mid - 1;
            } else {
                lo = mid + 1;  // viz: front-part
            }
        }
        out += to_string(ans) + "\n";  // viz: answer
    }
    cout << out;
    return 0;
}
