#include <bits/stdc++.h>
using namespace std;

// Reduce first, then add: k % m lies in (-m, m), so pos + k % m lies in (-m, 2m) and can
// never overflow. C++ % keeps the sign of the left side, so the result can be negative:
// (x % m + m) % m moves it into 0..m-1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long m;
    cin >> n >> m;
    string out;
    long long pos = 0;
    for (int i = 1; i <= n; i++) {
        long long k;
        cin >> k;
        pos = ((pos + k % m) % m + m) % m;
        out += to_string(pos);
        out += '\n';                                                           // viz: move
    }
    cout << out;
    return 0;
}
