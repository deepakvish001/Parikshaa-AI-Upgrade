#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

const ll LIMIT = 1000000000000000000LL;  // 10^18

// Multiples of d in l..r, both ends included: r / d - (l - 1) / d.
ll between(ll l, ll r, ll d) { return r / d - (l - 1) / d; }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    ll k, a, b;
    cin >> q >> k >> a >> b;
    ll g = __gcd(a, b);
    // lcm = a / g * b can pass 2^63. If a / g > LIMIT / b, the lcm is above 10^18, so
    // no number up to r is its multiple: use LIMIT + 1 instead, which fits in long long.
    ll both = (a / g > LIMIT / b) ? LIMIT + 1 : a / g * b;
    string out;
    while (q--) {
        ll l, r;
        cin >> l >> r;
        ll sealed = between(l, r, k);                                          // viz: seal
        ll kept = (r - l + 1) - between(l, r, a) - between(l, r, b) + between(l, r, both);  // viz: keep
        out += to_string(sealed) + " " + to_string(kept) + "\n";               // viz: answer
    }
    cout << out;
    return 0;
}
