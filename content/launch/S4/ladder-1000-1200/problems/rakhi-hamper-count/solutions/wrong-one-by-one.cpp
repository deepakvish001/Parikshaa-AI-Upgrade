#include <bits/stdc++.h>
using namespace std;

// Too slow: tries x = 1, 2, 3, ... and checks each x in O(n). Correct, but the answer can be
// about 10^8 or more, so this is about 10^8 checks of n items.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n), b(n);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    long long x = 0;
    while (true) {
        long long need = 0, y = x + 1;
        bool ok = true;
        for (int i = 0; i < n && ok; i++) {
            if (a[i] * y > b[i]) {
                need += a[i] * y - b[i];
                if (need > k) ok = false;
            }
        }
        if (!ok) break;
        x = y;
    }
    cout << x << "\n";
    return 0;
}
