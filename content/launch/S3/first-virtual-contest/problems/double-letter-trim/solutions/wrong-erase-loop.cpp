#include <bits/stdc++.h>
using namespace std;

// Bug: correct but slow. It really removes flowers: scan the circle from the start, and at the
// first 2 equal neighbours erase 1 of them and scan again from the start. Each erase moves the
// rest of the string, and each new scan walks over the good part again. On a garland like
// abab...ab followed by 10^5 equal letters that is about 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        int removed = 0;
        while (true) {
            int m = s.size();
            if (m == 1) break;
            int found = -1;
            for (int i = 0; i < m; i++) {
                if (s[i] == s[(i + 1) % m]) {
                    found = (i + 1) % m;
                    break;
                }
            }
            if (found < 0) break;
            s.erase(s.begin() + found);
            removed++;
        }
        out += to_string(removed) + "\n";
    }
    cout << out;
    return 0;
}
