#include <bits/stdc++.h>
using namespace std;

// The "obvious" greedy: the cartons are full except the last, so the answer is
// ceil((x + 2y) / c). It fits every sample, but with an odd c a carton full of big
// packets wastes 1 unit: x = 0, y = 3, c = 3 needs 3 cartons, not 2.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long x, y, c;
        cin >> x >> y >> c;
        cout << (x + 2 * y + c - 1) / c << "\n";
    }
    return 0;
}
