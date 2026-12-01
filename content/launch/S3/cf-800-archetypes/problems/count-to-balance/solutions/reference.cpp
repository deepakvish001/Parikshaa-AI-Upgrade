#include <bits/stdc++.h>
using namespace std;

// Each change moves r - g by exactly 2, so the answer is |r - g| / 2, or -1 when n is odd.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n;
        string s;
        cin >> n >> s;
        int r = (int)count(s.begin(), s.end(), 'R');
        int g = n - r;                                                         // viz: count
        if (n % 2 == 1) {
            out += "-1\n";                                                     // viz: odd
        } else {
            out += to_string(abs(r - g) / 2) + "\n";                           // viz: answer
        }
    }
    cout << out;
    return 0;
}
