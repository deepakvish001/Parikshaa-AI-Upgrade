#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        int m;
        cin >> m;
        // Every submask keeps only bits of m: there are 2^popcount(m) of them.
        out += to_string(1 << __builtin_popcount(m));
        out += '\n';
        int s = m;  // viz: start
        while (true) {
            out += to_string(s);
            if (s == 0) break;  // 0, the empty pack, is the last submask: stop only after printing it
            out += ' ';
            int prev = s;
            s = (prev - 1) & m;  // viz: step
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
