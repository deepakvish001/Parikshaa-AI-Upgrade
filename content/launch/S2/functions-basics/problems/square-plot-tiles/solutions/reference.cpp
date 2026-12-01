#include <bits/stdc++.h>
using namespace std;

// Tiles on a square plot with side x. x is already long long, so x * x is done in 64 bits:
// up to 10^18, which fits (long long goes up to about 9.2 * 10^18).
long long square(long long x) {
    return x * x;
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
        long long sa = square(a);  // viz: first
        long long sb = square(b);  // viz: second
        long long total = sa + sb;
        out += to_string(total);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
