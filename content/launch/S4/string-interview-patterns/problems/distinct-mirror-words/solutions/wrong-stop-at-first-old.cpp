#include <bits/stdc++.h>
using namespace std;

// Walks OUTWARDS from each centre and stops as soon as it meets a mirror word it has seen before.
// But a short old word can sit inside a longer new one: in abab, the centre at the second a meets
// the old word a first and stops, so it never sees the new word bab.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    unordered_set<string> seen;
    for (int c = 0; c < 2 * n - 1; c++) {
        int l = c / 2, r = l + c % 2;
        while (l >= 0 && r < n && s[l] == s[r]) {
            string p = s.substr(l, r - l + 1);
            if (seen.count(p)) break;
            seen.insert(p);
            l--;
            r++;
        }
    }
    cout << seen.size() << '\n';
    return 0;
}
