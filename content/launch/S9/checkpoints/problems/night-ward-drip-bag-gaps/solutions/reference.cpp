#include <bits/stdc++.h>
using namespace std;

// A bag holds v ml, gives r ml a minute, the nurse looks every c minutes. Return the dry minutes in the first T.
long long dryMinutes(long long v, long long r, long long c, long long T) {
    long long lasts = (v + r - 1) / r;  // viz: lasts
    long long roundLength = (lasts + c - 1) / c * c;  // viz: round
    long long whole = T / roundLength, rest = T % roundLength;
    return whole * (roundLength - lasts) + std::max(0LL, rest - lasts);  // viz: total
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        long long v, r, c, T;
        cin >> v >> r >> c >> T;
        cout << dryMinutes(v, r, c, T) << '\n';
    }
    return 0;
}
