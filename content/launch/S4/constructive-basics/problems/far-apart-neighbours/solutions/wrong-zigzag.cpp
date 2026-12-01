#include <bits/stdc++.h>
using namespace std;

// Mistake: the zig-zag 1 n 2 n-1 3 ... makes the first gaps big, but they shrink by 1 each
// step, and the last gap in the middle is 1: for n = 4 the line is 1 4 2 3.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        if (n == 2 || n == 3) {
            out += "-1\n";
            continue;
        }
        int lo = 1, hi = n;
        for (int i = 0; i < n; i++) {
            int v = (i % 2 == 0) ? lo++ : hi--;
            out += to_string(v);
            out += (i == n - 1 ? '\n' : ' ');
        }
    }
    cout << out;
    return 0;
}
