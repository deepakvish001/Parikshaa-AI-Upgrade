#include <bits/stdc++.h>
using namespace std;

// a, e, i, o, u, small or capital. 'y' is a consonant in this problem.
bool isVowel(char c) {
    char lower = tolower(c);
    return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
}

int countVowels(const string& w) {
    int v = 0;
    for (char c : w) {
        if (isVowel(c)) {
            v++;  // viz: vowel
        }
    }
    return v;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string w;
        cin >> w;
        int v = countVowels(w);
        out += to_string(v) + " " + to_string((int)w.size() - v) + "\n";  // viz: print
    }
    cout << out;
    return 0;
}
