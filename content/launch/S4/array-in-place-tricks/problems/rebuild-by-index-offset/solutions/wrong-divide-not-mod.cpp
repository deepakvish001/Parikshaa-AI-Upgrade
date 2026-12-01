#include <bits/stdc++.h>
using namespace std;

// Bug: reads a[a[i]] / n instead of a[a[i]] % n. / n is the NEW value of a cell already done in
// this pass, and 0 for a cell not reached yet, so it never reads the old seat it needs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = 0; i < n; i++) a[i] += (a[a[i]] / n) * n;
    for (int i = 0; i < n; i++) a[i] /= n;
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
