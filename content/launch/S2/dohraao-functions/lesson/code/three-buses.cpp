#include <bits/stdc++.h>
using namespace std;

long long gcdOf(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

long long lcmOf(long long a, long long b) {
    return a / gcdOf(a, b) * b;
}

// One test case: three bus gaps in minutes; when do all three leave together again?
void solve() {
    long long a, b, c;
    cin >> a >> b >> c;
    cout << lcmOf(lcmOf(a, b), c) << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) solve();
    return 0;
}
