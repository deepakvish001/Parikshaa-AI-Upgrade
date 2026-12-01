#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int bestLen = 0, bestStart = 0;
    for (int c = 0; c < 2 * n - 1; c++) {
        int lo = c / 2;          // even c: the centre is the letter lo; odd c: the gap between lo and lo + 1
        int hi = lo + c % 2;
        int k = 0;               // grow outward while the 2 ends match
        while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
        int length = (lo == hi) ? 2 * k - 1 : 2 * k;
        int start = lo - k + 1;
        if (length > bestLen) { bestLen = length; bestStart = start; }   // viz: centre
    }
    cout << bestLen << '\n' << s.substr(bestStart, bestLen) << '\n';
    return 0;
}
