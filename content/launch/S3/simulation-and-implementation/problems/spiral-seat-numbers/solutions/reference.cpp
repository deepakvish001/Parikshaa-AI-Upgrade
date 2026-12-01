#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Ring d holds the seats with min(r - 1, c - 1, n - r, m - c) = d. The d outer rings
// hold n * m - (n - 2d)(m - 2d) seats. n * m reaches 10^18: long long everywhere.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    ll n, m;
    int q;
    cin >> n >> m >> q;
    auto before = [&](ll d) { return n * m - (n - 2 * d) * (m - 2 * d); };
    string out;
    for (int i = 0; i < q; i++) {
        string kind;
        cin >> kind;
        if (kind == "P") {
            ll r, c;
            cin >> r >> c;
            ll d = min(min(r - 1, c - 1), min(n - r, m - c));
            ll h = n - 2 * d, w = m - 2 * d, top = d + 1, left = d + 1, bottom = n - d, right = m - d, off;
            if (r == top) off = c - left;
            else if (c == right) off = (w - 1) + (r - top);
            else if (r == bottom) off = (w - 1) + (h - 1) + (right - c);
            else off = 2 * (w - 1) + (h - 1) + (bottom - r);
            ll seat = before(d) + off + 1;
            out += to_string(seat) + "\n";                                     // viz: seat
        } else {
            ll k;
            cin >> k;
            ll lo = 0, hi = (min(n, m) - 1) / 2;
            while (lo < hi) {
                ll mid = (lo + hi + 1) / 2;
                if (before(mid) < k) lo = mid;
                else hi = mid - 1;
            }
            ll d = lo, o = k - 1 - before(d);
            ll h = n - 2 * d, w = m - 2 * d, top = d + 1, left = d + 1, bottom = n - d, right = m - d, rr, cc;
            if (o <= w - 1) rr = top, cc = left + o;
            else if (o <= (w - 1) + (h - 1)) rr = top + o - (w - 1), cc = right;
            else if (o <= 2 * (w - 1) + (h - 1)) rr = bottom, cc = right - (o - (w - 1) - (h - 1));
            else rr = bottom - (o - 2 * (w - 1) - (h - 1)), cc = left;
            out += to_string(rr) + " " + to_string(cc) + "\n";                 // viz: find
        }
    }
    cout << out;
    return 0;
}
