#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int a, b;                 // 10^9 fits in an int, so this looks safe
        cin >> a >> b;
        int x = a, y = b;
        while (y != 0) {
            int r = x % y;
            x = y;
            y = r;
        }
        long long lcm = a * b / x;   // a * b is worked out in int first and wraps before it reaches lcm
        cout << lcm << "\n";
    }
    return 0;
}
