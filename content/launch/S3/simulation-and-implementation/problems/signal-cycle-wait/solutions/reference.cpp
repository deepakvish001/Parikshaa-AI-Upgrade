#include <bits/stdc++.h>
using namespace std;

// Reduce each time modulo the cycle. Green is [0, g): the second g is already yellow.
// The cycle can be 3 * 10^9, so everything is long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long g, y, r;
    int q;
    cin >> g >> y >> r >> q;
    long long cycle = g + y + r;
    auto isGreen = [&](long long p) { return p < g; };
    string out;
    for (int j = 0; j < q; j++) {
        long long t;
        cin >> t;
        long long p = t % cycle;                                               // viz: phase
        if (isGreen(p)) {
            out += "0\n";                                                      // viz: green
        } else {
            out += to_string(cycle - p) + "\n";                                // viz: stop
        }
    }
    cout << out;
    return 0;
}
