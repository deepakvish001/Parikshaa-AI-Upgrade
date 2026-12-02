#include <bits/stdc++.h>
using namespace std;

// Bug: ANDs only the 2 ends, l & r. The numbers between them can clear more bits: for 9..11 the
// answer is 9 & 10 & 11 = 8, but 9 & 11 = 9.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long l, r;
        cin >> l >> r;
        out += to_string(l & r);
        out += '\n';
    }
    cout << out;
    return 0;
}
