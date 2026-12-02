#include <bits/stdc++.h>
using namespace std;

// Mistake: checks only that both words have the same length and use the same letters, as if a
// repaint could change how many tiles a letter has. "aab" and "abb" pass, but so do "aabbbb" and
// "aaabbb", and those cannot be matched: the counts {2, 4} never become {3, 3}.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        string s, t;
        cin >> s >> t;
        set<char> a(s.begin(), s.end()), b(t.begin(), t.end());
        cout << (s.size() == t.size() && a == b ? "YES" : "NO") << "\n";
    }
    return 0;
}
