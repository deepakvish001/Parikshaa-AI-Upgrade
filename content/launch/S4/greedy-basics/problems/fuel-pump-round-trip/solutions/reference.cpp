#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> g(n + 1), c(n + 1);
    for (int i = 1; i <= n; i++) cin >> g[i];
    for (int i = 1; i <= n; i++) cin >> c[i];
    // tank and total can reach 2 * 10^14 in size, so long long.
    int start = 1;        // the earliest start that has not failed yet
    long long tank = 0;   // fuel left on arrival at the next pump, counted from start
    long long total = 0;  // fuel given minus fuel used over the whole circle
    for (int i = 1; i <= n; i++) {
        long long d = g[i] - c[i];
        total += d;
        tank += d;  // viz: drive
        if (tank < 0) {
            // The road after pump i cannot be driven from start, nor from any pump between start and i.
            start = i + 1;
            tank = 0;  // viz: reset
        }
    }
    cout << (total >= 0 ? start : -1) << "\n";
    return 0;
}
