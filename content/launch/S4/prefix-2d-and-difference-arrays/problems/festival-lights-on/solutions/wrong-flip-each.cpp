#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every switch flips its bulbs one by one. With 10^5 switches
// that each cover about 10^6 bulbs, that is about 10^11 flips.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> bulb(n + 1, 0);
    for (int j = 0; j < m; j++) {
        int l, r;
        cin >> l >> r;
        for (int i = l; i <= r; i++) bulb[i] ^= 1;
    }
    int on = 0;
    for (int i = 1; i <= n; i++) on += bulb[i];
    cout << on << "\n";
    return 0;
}
