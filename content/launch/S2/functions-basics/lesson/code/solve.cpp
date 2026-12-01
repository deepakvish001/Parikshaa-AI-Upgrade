#include <bits/stdc++.h>
using namespace std;

long long maxOfTwo(long long x, long long y) {
    if (x > y) return x;
    return y;
}

// One test case: read it, work on it, print its answer.
void solve() {
    long long a, b;
    cin >> a >> b;
    cout << maxOfTwo(a, b) << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) solve();
    return 0;
}
