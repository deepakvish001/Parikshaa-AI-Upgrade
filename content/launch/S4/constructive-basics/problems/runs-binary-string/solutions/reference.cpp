#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int c = 0; c < t; c++) {
        int a, b, x;
        cin >> a >> b >> x;
        if (x > 2 * min(a, b)) {  // x changes need x + 1 runs, and the runs of 1 letter alternate with the other
            out += "-1\n";   // viz: none
            continue;
        }
        // start with the letter we have more of: it gets the extra run when x + 1 is odd
        char big = '0', small = '1';
        int p = a, q = b;
        if (a < b) { big = '1'; small = '0'; p = b; q = a; }
        int runs = x + 1;
        int nbig = (runs + 1) / 2;   // runs of the more frequent letter
        int nsmall = runs / 2;       // runs of the other letter
        for (int j = 0; j < runs; j++) {
            char ch;
            int length;
            if (j % 2 == 0) {
                ch = big;
                length = (j == 0) ? p - (nbig - 1) : 1;   // all extra copies go in the first run
            } else {
                ch = small;
                length = (j == 1) ? q - (nsmall - 1) : 1;
            }
            out.append(length, ch);   // viz: run
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
