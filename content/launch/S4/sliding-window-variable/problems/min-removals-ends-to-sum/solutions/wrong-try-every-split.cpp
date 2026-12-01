#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every count a of front wagons it adds back wagons one by one until
// the load reaches x. When x is close to the whole train, each inner walk is long: about
// n^2 / 2 = 2 * 10^10 steps for 2 * 10^5 wagons.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> w(n);
    for (auto &v : w) cin >> v;
    int best = -1;
    long long front = 0;
    for (int a = 0; a <= n; a++) {
        if (a > 0) front += w[a - 1];
        if (front > x) break;
        long long s = front;
        for (int b = 0; a + b <= n; b++) {
            if (b > 0) s += w[n - b];
            if (s >= x) {
                if (s == x && (best < 0 || a + b < best)) best = a + b;
                break;
            }
        }
    }
    cout << best << '\n';
    return 0;
}
