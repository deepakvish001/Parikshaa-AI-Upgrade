#include <bits/stdc++.h>
using namespace std;

// Wrong: returns long long, but x and y are int, so x - y is done in 32 bits and
// overflows before it is widened when the stops are far apart on opposite sides.
long long absDiff(int x, int y) {
    if (x > y) return x - y;
    return y - x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int x, y;
        cin >> x >> y;
        cout << absDiff(x, y) << '\n';
    }
    return 0;
}
