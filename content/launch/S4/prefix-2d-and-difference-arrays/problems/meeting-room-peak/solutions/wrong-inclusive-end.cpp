#include <bits/stdc++.h>
using namespace std;

// Mistake: treats the end minute e as part of the booking and writes d[e + 1] -= 1. Then a booking
// that ends at minute x and the next one that starts at minute x both count at minute x.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(1000002, 0);
    for (int j = 0; j < n; j++) {
        int s, e;
        cin >> s >> e;
        d[s] += 1;
        d[e + 1] -= 1;
    }
    int cur = 0, best = 0, at = 0;
    for (int t = 0; t <= 1000000; t++) {
        cur += d[t];
        if (cur > best) {
            best = cur;
            at = t;
        }
    }
    cout << best << " " << at << "\n";
    return 0;
}
