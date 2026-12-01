#include <bits/stdc++.h>
using namespace std;

// WRONG (too slow): finds the cycle that holds t by walking from time 0, 1 cycle at a time.
// With a cycle of a few seconds and t near 10^18 that is about 10^17 steps per car.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long g, y, r;
    int q;
    cin >> g >> y >> r >> q;
    long long cycle = g + y + r;
    string out;
    for (int j = 0; j < q; j++) {
        long long t;
        cin >> t;
        long long start = 0;
        while (start + cycle <= t) start += cycle;
        long long p = t - start;
        out += (p < g ? string("0") : to_string(cycle - p)) + "\n";
    }
    cout << out;
    return 0;
}
