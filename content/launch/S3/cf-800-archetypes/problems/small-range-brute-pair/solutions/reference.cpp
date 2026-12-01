#include <bits/stdc++.h>
using namespace std;

// A side is between 1 and 100, so try all 100 values of a; a + b = p / 2 fixes b.
// b is checked against 100 BEFORE the product, so a * b is at most 10^4 and fits in int.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int x, p;
        cin >> x >> p;
        string ans = "-1";
        if (p % 2 == 0) {
            int q = p / 2;
            for (int a = 1; a <= 100; a++) {
                int b = q - a;
                if (b < a) break;
                if (b <= 100) {
                    int area = a * b;                                          // viz: check
                    if (area == x) {
                        ans = to_string(a) + " " + to_string(b);
                        break;
                    }
                }
            }
        }
        out += ans + "\n";                                                     // viz: answer
    }
    cout << out;
    return 0;
}
