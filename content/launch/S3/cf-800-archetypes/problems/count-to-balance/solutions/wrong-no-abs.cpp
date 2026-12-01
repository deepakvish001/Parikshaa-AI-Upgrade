#include <bits/stdc++.h>
using namespace std;

// WRONG: a pattern that fits the samples, where red is never the smaller colour:
// "the extra reds change, (r - g) / 2". With more greens it prints a negative number.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        int r = (int)count(s.begin(), s.end(), 'R');
        int g = n - r;
        if (n % 2 == 1) out += "-1\n";
        else out += to_string((r - g) / 2) + "\n";
    }
    cout << out;
    return 0;
}
