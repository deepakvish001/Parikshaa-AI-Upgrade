#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: answers "find v" by walking the seats 0, 1, 2, ... until the code at the
// seat is v. A seat number can be close to 2^60, so one query can need about 10^18 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    string out;
    while (q--) {
        string kind;
        unsigned long long val, ans = 0;
        cin >> kind >> val;
        if (kind == "pos") {
            ans = val ^ (val >> 1);
        } else {
            unsigned long long i = 0;
            while ((i ^ (i >> 1)) != val) i++;
            ans = i;
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
