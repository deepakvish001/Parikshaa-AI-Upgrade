#include <bits/stdc++.h>
using namespace std;

// Start from 1 and multiply by base exactly exp times.
// For exp = 0 the loop never runs, so power(b, 0) = 1. long long holds up to about 9.2 * 10^18.
long long power(long long base, int exp) {
    long long result = 1;
    for (int i = 0; i < exp; i++) {
        result *= base;  // viz: multiply
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long s;
        int h;
        cin >> s >> h;
        long long cells = s * power(2, h);
        out += to_string(cells);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
