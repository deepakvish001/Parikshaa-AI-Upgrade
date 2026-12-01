#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                // viz: read-t
    for (int tc = 1; tc <= t; tc++) {
        long long a, b;
        cin >> a >> b;                       // viz: read-ab
        long long x = a, y = b;
        while (y != 0) {
            long long r = x % y;
            x = y;
            y = r;
        }
        long long g = x;                     // viz: gcd
        cout << a / g * b << "\n";           // viz: print
    }
    return 0;
}
