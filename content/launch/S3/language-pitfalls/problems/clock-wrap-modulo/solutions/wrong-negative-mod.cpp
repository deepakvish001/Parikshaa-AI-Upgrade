#include <bits/stdc++.h>
using namespace std;

// Bug: pos = (pos + k) % m. The sum cannot overflow here (pos < m <= 10^9), but C++ %
// keeps the sign of the left side: after a backward move the "position" is negative,
// for example -1 instead of 11 on a ring of 12.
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
        pos = (pos + k) % m;
        out += to_string(pos);
        out += '\n';
    }
    cout << out;
    return 0;
}
