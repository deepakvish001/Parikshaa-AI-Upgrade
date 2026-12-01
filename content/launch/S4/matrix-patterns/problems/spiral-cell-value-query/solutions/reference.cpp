#include <bits/stdc++.h>
using namespace std;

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
        long long d = min({r - 1, c - 1, n - r, m - c});   // ring of (r, c); ring 0 is the outer border
        long long before = 2 * d * (n + m) - 4 * d * d;   // viz: ring
        long long h = n - 2 * d, w = m - 2 * d;   // ring d spans h rows and w columns
        long long rr = r - d, cc = c - d;   // position inside ring d, 1-based
        long long off;
        if (rr == 1) off = cc - 1;   // top side, left to right
        else if (cc == w) off = (w - 1) + (rr - 1);   // right side, top to bottom
        else if (rr == h) off = (w - 1) + (h - 1) + (w - cc);   // bottom side, right to left
        else off = 2 * (w - 1) + (h - 1) + (h - rr);   // left side, bottom to top
        long long ans = before + off + 1;
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
