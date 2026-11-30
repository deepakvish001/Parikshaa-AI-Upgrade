#include <bits/stdc++.h>
using namespace std;

// Bug: tries the divider before the first mango (p = 0) and after the last (p = n) too,
// so one crate can be empty. On a belt of only ripe mangoes it sends all of them to the
// market and prints n 0, but the pickle crate must get at least 1 mango.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int onesRight = 0;
    for (char c : s) onesRight += (c == '1');
    int zerosLeft = 0, best = onesRight, bestCut = 0;
    for (int p = 1; p <= n; p++) {
        if (s[p - 1] == '0') zerosLeft++;
        else onesRight--;
        int score = zerosLeft + onesRight;
        if (score > best) { best = score; bestCut = p; }
    }
    cout << best << ' ' << bestCut << '\n';
    return 0;
}
