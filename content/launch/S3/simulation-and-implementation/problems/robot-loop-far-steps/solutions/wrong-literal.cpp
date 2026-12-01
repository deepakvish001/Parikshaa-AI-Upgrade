#include <bits/stdc++.h>
using namespace std;

// Wrong on purpose: does exactly what the statement says, 1 step at a time. Correct, but a
// question with k = 10^18 needs 10^18 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    string s;
    cin >> m >> q >> s;
    string out;
    for (int idx = 0; idx < q; idx++) {
        long long k;
        cin >> k;
        long long x = 0, y = 0;
        for (long long t = 0; t < k; t++) {
            char c = s[t % m];
            x += (c == 'R') - (c == 'L');
            y += (c == 'U') - (c == 'D');
        }
        out += to_string(x) + ' ' + to_string(y) + '\n';
    }
    long long tx, ty;
    cin >> tx >> ty;
    long long x = 0, y = 0, best = -1;
    for (long long t = 0; t <= 400000000LL; t++) {
        if (x == tx && y == ty) { best = t; break; }
        char c = s[t % m];
        x += (c == 'R') - (c == 'L');
        y += (c == 'U') - (c == 'D');
    }
    out += to_string(best) + '\n';
    cout << out;
    return 0;
}
