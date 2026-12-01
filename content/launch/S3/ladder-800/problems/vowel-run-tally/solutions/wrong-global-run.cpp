#include <bits/stdc++.h>
using namespace std;

// The run counter cur is global and is set to 0 only at a consonant, never at the start
// of a word. If 1 word ends with a vowel and the next starts with one, the run goes on
// across the 2 words: the block is not counted and the longest run comes out too long.
int cur = 0;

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
        int blocks = 0, best = 0;
        for (char c : s) {
            if (isVowel(c)) {
                cur++;
                if (cur == 1) blocks++;
                best = max(best, cur);
            } else {
                cur = 0;
            }
        }
        out += to_string(blocks) + " " + to_string(best) + "\n";
    }
    cout << out;
    return 0;
}
