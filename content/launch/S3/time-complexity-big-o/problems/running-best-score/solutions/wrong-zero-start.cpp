#include <bits/stdc++.h>
using namespace std;

// Bug: starts the running best at 0. If every score so far is negative, it prints 0,
// a score nobody ever got.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int best = 0;
    string out;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        best = max(best, x);
        if (i > 0) out += ' ';
        out += to_string(best);
    }
    cout << out << '\n';
    return 0;
}
