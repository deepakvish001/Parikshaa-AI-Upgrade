#include <bits/stdc++.h>
using namespace std;

bool isVowel(char c) {
    if (c >= 'A' && c <= 'Z') c = c - 'A' + 'a';
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

// Wrong: treats every character that is not a vowel as a consonant,
// so spaces, digits and signs are counted too.
int main() {
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\r') s.pop_back();
    int vowels = 0, consonants = 0;
    for (char c : s) {
        if (isVowel(c)) vowels++;
        else consonants++;
    }
    cout << vowels << ' ' << consonants << '\n';
    return 0;
}
