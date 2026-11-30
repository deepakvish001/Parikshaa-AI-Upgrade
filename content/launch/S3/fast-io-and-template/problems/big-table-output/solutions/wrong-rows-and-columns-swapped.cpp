#include <bits/stdc++.h>
using namespace std;

// Bug: the outer loop walks the prices and the inner loop the sizes, so it prints m lines of n
// values: the table turned on its side. Every cell value is right, but in the wrong place.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    string out;
    for (int j = 0; j < m; j++) {
        for (int i = 0; i < n; i++) {
            if (i > 0) out += ' ';
            out += to_string(a[i] * b[j]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
