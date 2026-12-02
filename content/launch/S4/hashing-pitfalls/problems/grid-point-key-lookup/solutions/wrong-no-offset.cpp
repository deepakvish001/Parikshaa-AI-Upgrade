#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    set<long long> seen;
    // BUG: W = 10^9 + 1 is enough room for y in 0..10^9, but y can be negative. Then (x, -1) and
    // (x - 1, 10^9) both give x * W - 1: a negative y borrows from the x part.
    const long long W = 1000000001LL;
    for (int i = 0; i < n; i++) {
        long long x, y;
        cin >> x >> y;
        seen.insert(x * W + y);
    }
    string out;
    for (int i = 0; i < q; i++) {
        long long x, y;
        cin >> x >> y;
        out += seen.count(x * W + y) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
