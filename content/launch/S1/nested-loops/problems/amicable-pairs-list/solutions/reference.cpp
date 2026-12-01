#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                        // viz: read
    int found = 0;
    for (int a = 2; a <= n; a++) {
        int sa = 1;
        for (int d = 2; d * d <= a; d++) {
            if (a % d == 0) {
                sa += d;
                if (d != a / d) sa += a / d;
            }
        }
        int b = sa;
        if (a < b && b <= n) {
            int sb = 1;                              // viz: candidate
            for (int d = 2; d * d <= b; d++) {
                if (b % d == 0) {
                    sb += d;
                    if (d != b / d) sb += b / d;
                }
            }
            if (sb == a) {
                cout << a << " " << b << "\n";      // viz: pair
                found++;
            }
        }
    }
    if (found == 0) cout << "NONE\n";
    return 0;
}
