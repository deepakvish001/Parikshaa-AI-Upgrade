#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    // After the sign fix dx is in 0..2 * 10^9 and dy in -2 * 10^9..2 * 10^9.
    const long long OFF = 2000000000LL, W = 4000000001LL;   // key below 8.1 * 10^18
    // About 10^6 keys: collecting them in a vector and sorting is faster here than an
    // unordered_set (no node for every key), and it counts the same different keys.
    vector<long long> keys;
    keys.reserve((size_t)n * (n - 1) / 2 + 1);
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            long long dx = x[j] - x[i], dy = y[j] - y[i];   // up to 2 * 10^9 in size
            long long g = std::gcd(llabs(dx), llabs(dy));   // 0 only when the 2 posts stand at 1 point
            if (g == 0) continue;   // the same point: no wire, no direction
            dx /= g;
            dy /= g;
            if (dx < 0 || (dx == 0 && dy < 0)) {   // (dx, dy) and (-dx, -dy) are 1 direction
                dx = -dx;
                dy = -dy;
            }
            keys.push_back(dx * W + (dy + OFF));   // viz: pair
        }
    }
    sort(keys.begin(), keys.end());
    long long different = unique(keys.begin(), keys.end()) - keys.begin();
    cout << different << "\n";
    return 0;
}
