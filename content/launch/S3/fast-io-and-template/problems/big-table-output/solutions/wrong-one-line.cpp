#include <bits/stdc++.h>
using namespace std;

// Bug: every value is followed by a space and the only '\n' is printed at the very end, so all
// n * m cells land on 1 line. The trailing space alone would be forgiven; the missing row breaks
// are not.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    string out;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) out += to_string(a[i] * b[j]) + ' ';
    out += '\n';
    cout << out;
    return 0;
}
