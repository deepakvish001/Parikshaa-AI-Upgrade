#include <bits/stdc++.h>
using namespace std;

// Mistake: tests the sign with u > 2^(w - 1) instead of u >= 2^(w - 1). The pattern with only
// the sign bit set (128 for w = 8) is the most negative value, -128, but this prints 128.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int t = 0; t < q; t++) {
        int w;
        long long u;
        cin >> w >> u;
        long long half = 1LL << (w - 1);
        long long s = u > half ? u - 2 * half : u;
        long long v = u ^ (2 * half - 1);
        cout << s << ' ' << v << '\n';
    }
    return 0;
}
