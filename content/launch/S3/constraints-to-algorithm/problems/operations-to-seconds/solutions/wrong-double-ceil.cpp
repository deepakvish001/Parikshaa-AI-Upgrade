#include <bits/stdc++.h>
using namespace std;

// Bug: a double keeps only about 15-16 digits. For c above 2^53 the division is rounded,
// so ceil works on a number that is already wrong.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long c, s;
        cin >> c >> s;
        long long ans = (long long)ceil((double)c / s);
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
