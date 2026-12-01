#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: from every start i it walks right, counting lit lamps, until it has
// passed k of them, and compares each stretch with exactly k as a new string. With few lit
// lamps every start walks to the end: about n^2 / 2 = 2 * 10^10 steps for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    string best = "";
    bool found = false;
    for (int i = 0; i < n; i++) {
        int ones = 0;
        for (int j = i; j < n; j++) {
            if (s[j] == '1') ones++;
            if (ones > k) break;
            if (ones == k) {
                int len = j - i + 1;
                if (!found || len < (int)best.size() ||
                    (len == (int)best.size() && s.compare(i, len, best) < 0)) {
                    best = s.substr(i, len);
                    found = true;
                }
            }
        }
    }
    cout << (found ? best : string("NONE")) << '\n';
    return 0;
}
