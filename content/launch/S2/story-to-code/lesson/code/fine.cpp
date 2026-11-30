#include <bits/stdc++.h>
using namespace std;

// Library fine: a book is due on day `due` and returned on day `ret`.
// No fine if it is on time. Each of the first 7 late days costs 2 rupees; every later day costs 5.
long long fine(long long due, long long ret) {
    long long late = ret - due;
    if (late <= 0) return 0;
    if (late <= 7) return 2 * late;
    return 2 * 7 + 5 * (late - 7);
}

void solve() {
    long long due, ret;
    cin >> due >> ret;
    cout << fine(due, ret) << '\n';
}

int main() {
    int t;
    cin >> t;
    while (t--) solve();
    return 0;
}
