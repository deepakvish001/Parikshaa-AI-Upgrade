#include <bits/stdc++.h>
using namespace std;

// Mistake: resets the start when the tank is 0 as well as when it is below 0 ("tank <= 0"). Arriving
// with an empty tank is allowed, so it skips good starts: with g = c everywhere it prints n + 1 instead of 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> g(n + 1), c(n + 1);
    for (int i = 1; i <= n; i++) cin >> g[i];
    for (int i = 1; i <= n; i++) cin >> c[i];
    int start = 1;
    long long tank = 0, total = 0;
    for (int i = 1; i <= n; i++) {
        long long d = g[i] - c[i];
        total += d;
        tank += d;
        if (tank <= 0) {
            start = i + 1;
            tank = 0;
        }
    }
    cout << (total >= 0 ? start : -1) << "\n";
    return 0;
}
