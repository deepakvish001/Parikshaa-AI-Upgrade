#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    long long total = 0;         // at most n(n + 1) / 2 = 12502500, so int would fit; long long costs nothing
    for (int c = 0; c < 2 * n - 1; c++) {
        int lo = c / 2;          // even c: the middle is the letter lo; odd c: the gap between lo and lo + 1
        int hi = lo + c % 2;
        int k = 0;               // each successful step is 1 more mirror piece with this middle
        while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
        total += k;   // viz: centre
    }
    cout << total << '\n';
    return 0;
}
