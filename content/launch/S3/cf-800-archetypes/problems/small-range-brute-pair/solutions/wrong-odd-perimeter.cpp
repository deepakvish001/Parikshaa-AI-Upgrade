#include <bits/stdc++.h>
using namespace std;

// Bug: q = p / 2 without checking that p is even. Integer division rounds down, so an odd
// perimeter is treated as p - 1: x = 4, p = 9 finds 2 + 2 = 4 and prints "2 2", but a 2 by 2
// plot has perimeter 8, not 9.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int x, p;
        cin >> x >> p;
        int q = p / 2;
        string ans = "-1";
        for (int a = 1; a <= 100; a++) {
            int b = q - a;
            if (b < a) break;
            if (b <= 100 && a * b == x) {
                ans = to_string(a) + " " + to_string(b);
                break;
            }
        }
        out += ans + "\n";
    }
    cout << out;
    return 0;
}
