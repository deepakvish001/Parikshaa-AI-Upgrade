#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    string out;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        // First true: the first index with a[mid] >= x. n means "every room is below x".
        int first = n;
        int lo = 0, hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= x) {
                first = mid;  // viz: first-hit
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        if (first == n || a[first] != x) {
            out += "-1 -1\n";  // viz: absent
            continue;
        }
        // Last true: the last index with a[mid] <= x. It exists, because a[first] == x.
        int last = -1;
        lo = 0;
        hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= x) {
                last = mid;  // viz: last-hit
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        out += to_string(first + 1) + " " + to_string(last + 1) + "\n";  // viz: found
    }
    cout << out;
    return 0;
}
