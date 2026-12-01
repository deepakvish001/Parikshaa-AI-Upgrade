#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        // Mistake: only moves each operator in front of the two characters just before it,
        // as if every operand were a single letter. Works for ab+ but not when an operand is a whole expression.
        string r = s;
        for (size_t i = 0; i < r.size(); i++) {
            char c = r[i];
            if (c == '+' || c == '-' || c == '*' || c == '/' || c == '^') {
                if (i >= 2) {
                    r.erase(i, 1);
                    r.insert(r.begin() + (i - 2), c);
                }
            }
        }
        cout << r << '\n';
    }
    return 0;
}
