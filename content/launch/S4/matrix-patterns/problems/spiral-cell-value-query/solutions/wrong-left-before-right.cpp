#include <bits/stdc++.h>
using namespace std;

// Bug: checks the sides in the order top, left, bottom, right. On a normal ring that is fine,
// but when the ring is a single column (w = 1) its cells are on the left side AND the right
// side, and the left-side formula counts them bottom to top instead of top to bottom.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, m;
    int q;
    cin >> n >> m >> q;
    string out;
    while (q--) {
        long long r, c;
        cin >> r >> c;
        long long d = min({r - 1, c - 1, n - r, m - c});
        long long before = 2 * d * (n + m) - 4 * d * d;
        long long h = n - 2 * d, w = m - 2 * d;
        long long rr = r - d, cc = c - d;
        long long off;
        if (rr == 1) off = cc - 1;
        else if (cc == 1) off = 2 * (w - 1) + (h - 1) + (h - rr);
        else if (rr == h) off = (w - 1) + (h - 1) + (w - cc);
        else off = (w - 1) + (rr - 1);
        out += to_string(before + off + 1);
        out += '\n';
    }
    cout << out;
    return 0;
}
