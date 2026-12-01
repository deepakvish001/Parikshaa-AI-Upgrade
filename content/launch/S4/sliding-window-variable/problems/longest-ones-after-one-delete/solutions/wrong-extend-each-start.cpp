#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: from every start day it walks right until a second missed day.
// With few missed days each walk is long: about n^2 / 2 = 2 * 10^10 steps for 2 * 10^5 days.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int best = 0;
    for (int i = 0; i < n; i++) {
        int zeros = 0, j = i;
        while (j < n) {
            if (s[j] == '0') {
                zeros++;
                if (zeros > 1) break;
            }
            j++;
        }
        best = max(best, j - i - 1);
    }
    cout << best << '\n';
    return 0;
}
