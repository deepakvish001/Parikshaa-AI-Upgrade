#include <bits/stdc++.h>
using namespace std;

// Raise each slab only as much as needed, left to right. A ramp needs
// height >= previous height; stairs need height >= previous height + 1.
// The heights stay below 2^31, but the totals reach 2 * 10^14: long long.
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
            flat = max(h, flat);
            step = max(h, step + 1);
            cost_flat += flat - h;
            cost_step += step - h;                                             // viz: slab
        }
        out += to_string(cost_flat) + " " + to_string(cost_step) + "\n";       // viz: answer
    }
    cout << out;
    return 0;
}
