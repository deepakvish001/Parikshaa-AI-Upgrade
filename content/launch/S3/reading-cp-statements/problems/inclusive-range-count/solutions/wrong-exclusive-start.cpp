#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Bug: counts multiples in l..r as r / d - l / d. That is the count in l+1..r: the
// start l is left out, so when l itself is a multiple, 1 is missing. On sample 1,
// tickets 3..9 with k = 3 give 9/3 - 3/3 = 2 instead of 3 (3, 6 and 9).
const ll LIMIT = 1000000000000000000LL;

ll between(ll l, ll r, ll d) { return r / d - l / d; }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    ll k, a, b;
    cin >> q >> k >> a >> b;
    ll g = __gcd(a, b);
    ll both = (a / g > LIMIT / b) ? LIMIT + 1 : a / g * b;
    string out;
    while (q--) {
        ll l, r;
        cin >> l >> r;
        ll sealed = between(l, r, k);
        ll kept = (r - l + 1) - between(l, r, a) - between(l, r, b) + between(l, r, both);
        out += to_string(sealed) + " " + to_string(kept) + "\n";
    }
    cout << out;
    return 0;
}
