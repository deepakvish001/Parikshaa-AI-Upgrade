#include <bits/stdc++.h>
using namespace std;

// Bulb i (worth 2^i) flips once every 2^i steps, so counting from 0 to n it flips n / 2^i times.
long long flipsFromZero(long long n) {
    long long total = 0;
    long long step = 1;
    while (step <= n) {
        total += n / step;  // viz: bit
        step *= 2;  // step stays below 2 * 10^18, so it fits in long long
    }
    return total;  // viz: total
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        // The flips from a to b are the flips from 0 to b minus the flips from 0 to a.
        out += to_string(flipsFromZero(b) - flipsFromZero(a));
        out += '\n';
    }
    cout << out;
    return 0;
}
