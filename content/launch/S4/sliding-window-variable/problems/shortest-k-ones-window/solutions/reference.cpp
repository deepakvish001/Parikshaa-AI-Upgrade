#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    int ones = 0;          // lit lamps (1s) in the window s[l..r]
    int l = 0;
    int bestLen = n + 1;   // n + 1 means "no stretch found yet"
    int bestL = 0;
    for (int r = 0; r < n; r++) {
        if (s[r] == '1') ones++;
        while (ones > k) {   // 1 lit lamp too many: drop lamps from the left
            if (s[l] == '1') ones--;
            l++;
        }
        while (l <= r && s[l] == '0') l++;   // a shortest stretch never starts with an unlit lamp
        if (ones == k && s[r] == '1') {
            int length = r - l + 1;   // viz: cand
            if (length < bestLen || (length == bestLen && s.compare(l, length, s, bestL, length) < 0)) {
                bestLen = length;
                bestL = l;   // viz: better
            }
        }
    }
    if (bestLen > n) cout << "NONE\n";
    else cout << s.substr(bestL, bestLen) << '\n';
    return 0;
}
