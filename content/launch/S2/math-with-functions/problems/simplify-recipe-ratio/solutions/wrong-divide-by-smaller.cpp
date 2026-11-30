#include <bits/stdc++.h>
using namespace std;

// Wrong: divides both sides by the smaller number instead of the gcd.
// That is right only when the smaller number divides the bigger one;
// for 6 and 4 it prints 1:1, because 6 / 4 = 1 in integer division.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        long long s = a < b ? a : b;
        cout << a / s << ":" << b / s << '\n';
    }
    return 0;
}
