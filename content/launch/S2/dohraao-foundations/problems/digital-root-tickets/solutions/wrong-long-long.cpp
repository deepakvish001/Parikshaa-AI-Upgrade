#include <bits/stdc++.h>
using namespace std;

// Wrong: reads the ticket into a long long. A ticket with more than 18 or 19 digits does not fit:
// the read fails, the value is stuck at the largest long long, and every later ticket is lost too.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long x = 0;
        cin >> x;
        while (x >= 10) {
            long long s = 0;
            while (x > 0) {
                s += x % 10;
                x /= 10;
            }
            x = s;
        }
        cout << x << '\n';
    }
    return 0;
}
