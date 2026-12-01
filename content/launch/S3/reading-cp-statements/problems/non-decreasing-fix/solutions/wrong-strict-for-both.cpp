#include <bits/stdc++.h>
using namespace std;

// Bug: reads "non-decreasing" as "increasing" and uses the stairs rule
// (previous + 1) for the ramp too. A ramp may have equal neighbours: for
// 2 2 2 2 it prints 6 6 instead of 0 6.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        long long flat, step;
        cin >> flat;
        step = flat;
        long long cost_flat = 0, cost_step = 0;
        for (int i = 1; i < n; i++) {
            long long h;
            cin >> h;
            flat = max(h, flat + 1);
            step = max(h, step + 1);
            cost_flat += flat - h;
            cost_step += step - h;
        }
        out += to_string(cost_flat) + " " + to_string(cost_step) + "\n";
    }
    cout << out;
    return 0;
}
