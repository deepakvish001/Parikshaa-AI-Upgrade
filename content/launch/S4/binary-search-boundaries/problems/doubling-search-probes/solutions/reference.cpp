#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);  // line p of the register is a[p - 1]
    for (int& v : a) cin >> v;
    string out;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        // Part 1, doubling: look at lines 1, 2, 4, 8, ... until a number >= x or the line is past n.
        int looks = 0;
        int p = 1;
        while (p <= n) {
            looks++;  // viz: double
            if (a[p - 1] >= x) break;
            p *= 2;
        }
        // Part 2, the plain search on lines p / 2 + 1 .. min(p, n), exactly as the statement writes it.
        int lo = p / 2 + 1, hi = min(p, n);
        int pos = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            looks++;  // viz: inner
            if (a[mid - 1] == x) {
                pos = mid;
                break;
            }
            if (a[mid - 1] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        out += to_string(pos) + " " + to_string(looks) + "\n";  // viz: answer
    }
    cout << out;
    return 0;
}
