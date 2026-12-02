#include <bits/stdc++.h>
using namespace std;

// Bug: the bound is right, but the string always starts with 0. When there are more ones and
// x + 1 is odd, the zeros must fill (x + 2) / 2 runs, one more than the ones: with too few zeros
// the first run gets length 0 and the string comes out short.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int c = 0; c < t; c++) {
        int a, b, x;
        cin >> a >> b >> x;
        if (x > 2 * min(a, b)) {
            out += "-1\n";
            continue;
        }
        int runs = x + 1;
        int nzero = (runs + 1) / 2, none = runs / 2;
        for (int j = 0; j < runs; j++) {
            if (j % 2 == 0) out.append(j == 0 ? max(0, a - (nzero - 1)) : 1, '0');
            else out.append(j == 1 ? max(0, b - (none - 1)) : 1, '1');
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
