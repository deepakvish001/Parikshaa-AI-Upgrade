#include <bits/stdc++.h>
using namespace std;

// Wrong: checks only the small vowels, so a capital 'A' or 'I' is counted as a consonant.
bool isVowel(char c) {
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int countVowels(const string& w) {
    int v = 0;
    for (char c : w) {
        if (isVowel(c)) v++;
    }
    return v;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string w;
        cin >> w;
        int v = countVowels(w);
        cout << v << ' ' << (int)w.size() - v << '\n';
    }
    return 0;
}
