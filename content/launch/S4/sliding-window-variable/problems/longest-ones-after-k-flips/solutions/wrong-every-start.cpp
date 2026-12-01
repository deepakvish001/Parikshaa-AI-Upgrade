#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: from every start day it walks right until it meets the (k+1)-th 0.
// When k covers every 0, every walk goes to the end: about n^2 / 2 = 2 * 10^10 steps for
// n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    int best = 0;
    for (int l = 0; l < n; l++) {
        int zeros = 0;
        for (int r = l; r < n; r++) {
            if (s[r] == '0') zeros++;
            if (zeros > k) break;
            if (r - l + 1 > best) best = r - l + 1;
        }
    }
    cout << best << "\n";
    return 0;
}
