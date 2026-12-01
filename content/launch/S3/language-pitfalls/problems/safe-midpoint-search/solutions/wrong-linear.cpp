#include <bits/stdc++.h>
using namespace std;

// Try x = 1, 2, 3, ... while (x + 1)^e still fits, with a safe test. Correct, but for
// n = 2^63 - 1 a single question takes about 3 * 10^9 steps (e = 2) or 9 * 10^18 steps (e = 1).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n;
        int e;
        cin >> n >> e;
        long long x = 1;
        while (true) {
            long long y = x + 1;
            bool fits = y <= (e == 1 ? n : e == 2 ? n / y : n / y / y);
            if (!fits) break;
            x = y;
        }
        out += to_string(x) + '\n';
    }
    cout << out;
    return 0;
}
