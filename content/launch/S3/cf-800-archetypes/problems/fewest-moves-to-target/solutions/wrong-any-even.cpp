#include <bits/stdc++.h>
using namespace std;

// Bug: misreads DOWN as "subtract any even number", so going down takes 1 press for an
// even gap and 2 for an odd one. DOWN subtracts exactly 2: from 9 to 3 needs 3 presses.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        long long d = b - a;
        if (d == 0) cout << 0 << '\n';
        else if (d > 0) cout << ((d % 2 != 0) ? 1 : 2) << '\n';
        else cout << ((d % 2 == 0) ? 1 : 2) << '\n';
    }
    return 0;
}
