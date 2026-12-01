#include <bits/stdc++.h>
using namespace std;

static bool isVowel(char c) {
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out, s;
    while (t--) {
        cin >> s;
        // Declared inside the loop: every word starts from 0.
        int blocks = 0, best = 0, cur = 0;
        for (int i = 0; i < (int)s.size(); i++) {
            if (isVowel(s[i])) {
                cur++;
                if (cur == 1) blocks++;                                        // viz: start
                best = max(best, cur);
            } else {
                cur = 0;
            }
        }
        out += to_string(blocks) + " " + to_string(best) + "\n";              // viz: answer
    }
    cout << out;
    return 0;
}
