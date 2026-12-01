#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // w = the slot where the next box must stand; r = the slot we are reading.
    // Every slot from w to r - 1 is empty, so a[w] is 0 whenever w < r.
    int w = 0;
    long long lifted = 0;
    for (int r = 0; r < n; r++) {
        if (a[r] != 0) {
            if (r != w) {
                int t = a[w]; a[w] = a[r]; a[r] = t;
                lifted++;  // viz: lift
            }
            w++;  // viz: keep
        }
    }
    string out;
    out.reserve((size_t)n * 4 + 16);
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    out += to_string(lifted);
    out += '\n';
    cout << out;
    return 0;
}
