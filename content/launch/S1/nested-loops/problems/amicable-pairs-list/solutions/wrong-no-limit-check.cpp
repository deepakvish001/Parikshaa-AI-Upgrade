#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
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
        if (a < b) {                                 // b <= n is never checked
            int sb = 1;
            for (int d = 2; d * d <= b; d++) {
                if (b % d == 0) {
                    sb += d;
                    if (d != b / d) sb += b / d;
                }
            }
            if (sb == a) {
                cout << a << " " << b << "\n";
                found++;
            }
        }
    }
    if (found == 0) cout << "NONE\n";
    return 0;
}
