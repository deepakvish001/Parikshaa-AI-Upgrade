#include <bits/stdc++.h>
using namespace std;

// Mistake: computes a * b mod m by adding a, b times. Each sum stays below 2 * 10^18, so nothing
// overflows, but b can be close to 10^18: far too many additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long a, b, m;
        cin >> a >> b >> m;
        long long r = 0;
        for (long long i = 0; i < b; i++) r = (r + a) % m;
        cout << r << "\n";
    }
    return 0;
}
