#include <bits/stdc++.h>
using namespace std;

int gcdOf(int a, int b) {
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

// Wrong: the right formula, but in int. lcm(a, b) alone can reach 10^12,
// far past 2147483647, so the value wraps around and the answer is garbage.
int lcmOf(int a, int b) {
    return a / gcdOf(a, b) * b;
}

void solve() {
    int a, b, c;
    cin >> a >> b >> c;
    cout << lcmOf(lcmOf(a, b), c) << '\n';
}

int main() {
    int t;
    cin >> t;
    while (t--) solve();
    return 0;
}
