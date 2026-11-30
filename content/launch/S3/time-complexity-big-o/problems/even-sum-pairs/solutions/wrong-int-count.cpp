#include <bits/stdc++.h>
using namespace std;

// Bug: even and odd are int, so even * (even - 1) is an int product.
// From about 46342 numbers of one parity it passes 2^31 - 1 and wraps, even though the result is long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int even = 0, odd = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (x % 2 == 0) even++;
        else odd++;
    }
    long long pairs = even * (even - 1) / 2 + odd * (odd - 1) / 2;
    cout << pairs << "\n";
    return 0;
}
