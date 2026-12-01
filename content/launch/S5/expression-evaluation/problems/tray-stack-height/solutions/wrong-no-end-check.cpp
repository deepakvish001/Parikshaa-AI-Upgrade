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
        int height = 0, best = 0;
        bool ok = true;
        for (char c : s) {
            if (c == '+' || c == '-' || c == '*' || c == '/') {
                if (height < 2) { ok = false; break; }
                height--;
            } else {
                height++;
                best = max(best, height);
            }
        }
        // Mistake: never checks that exactly one value is left, so "ab" is accepted with 2 slots.
        if (ok) cout << best << '\n';
        else cout << "INVALID\n";
    }
    return 0;
}
