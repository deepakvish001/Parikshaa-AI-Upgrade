#include <bits/stdc++.h>
using namespace std;

// Bug: "a position is never negative, so make it unsigned". Then -3 becomes 2^64 - 3, and
// (pos + k) is taken mod 2^64 before % m. That is only right when m divides 2^64 (m a power
// of 2). On a ring of 12, 0 - 3 gives 18446744073709551613 % 12 = 1, not 9.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    unsigned long long m;
    cin >> n >> m;
    string out;
    unsigned long long pos = 0;
    for (int i = 1; i <= n; i++) {
        long long k;
        cin >> k;
        pos = (pos + (unsigned long long)k) % m;
        out += to_string(pos);
        out += '\n';
    }
    cout << out;
    return 0;
}
