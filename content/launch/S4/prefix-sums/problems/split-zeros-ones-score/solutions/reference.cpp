#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // Cut after p mangoes: zerosLeft = raw mangoes in s[1..p], onesRight = ripe ones in s[p+1..n].
    int onesRight = 0;
    for (char c : s) onesRight += (c == '1');
    int zerosLeft = 0, best = -1, bestCut = 0;
    for (int p = 1; p < n; p++) {
        if (s[p - 1] == '0') zerosLeft++;
        else onesRight--;
        int score = zerosLeft + onesRight;   // viz: cut
        if (score > best) { best = score; bestCut = p; }   // viz: better
    }
    cout << best << ' ' << bestCut << '\n';
    return 0;
}
