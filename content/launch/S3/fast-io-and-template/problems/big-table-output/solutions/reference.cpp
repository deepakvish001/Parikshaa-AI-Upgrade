#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    // long long already in the arrays: a product of 2 values up to 10^6 is up to 10^12.
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    string out;
    out.reserve((size_t)n * m * 14 + 16);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            long long v = a[i] * b[j];
            if (j > 0) out += ' ';
            out += to_string(v);                                               // viz: cell
        }
        out += '\n';                                                           // viz: row
    }
    // 1 write for the whole table; '\n' inside the string, never endl.
    cout << out;
    return 0;
}
