#include <bits/stdc++.h>
using namespace std;

// l + (l + 1) + ... + r = (l + r) * (r - l + 1) / 2.
// One of the two factors is always even, so the division is exact.
// |(l + r) * (r - l + 1)| is at most about 10^18: it fits in long long.
long long stripTotal(long long l, long long r) {
    long long count = r - l + 1;          // viz: count
    long long pair = l + r;               // viz: pair
    long long total = pair * count / 2;   // viz: total
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int i = 0; i < q; i++) {
        long long l, r;
        cin >> l >> r;
        out += to_string(stripTotal(l, r));   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
