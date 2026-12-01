#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<string> a(n);   // the diary names in dictionary order
    for (auto &s : a) cin >> s;
    string out;
    while (q--) {
        string p;
        cin >> p;
        string end = p + '{';   // '{' is the character right after 'z', so every name starting with p is < end
        // first true: the first index whose name is >= p (n if none)
        int lo = 0, hi = n - 1, L = n;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= p) {
                L = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        // first true: the first index whose name is >= end (n if none)
        lo = 0, hi = n - 1;   // viz: first
        int R = n;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= end) {
                R = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        int cnt = R - L;   // viz: count
        out += to_string(cnt);
        out += '\n';
    }
    cout << out;
    return 0;
}
