#include <bits/stdc++.h>
using namespace std;

// Turn a capital letter into its small letter first, then compare with the five vowels.
bool isVowel(char c) {
    if (c >= 'A' && c <= 'Z') c = c - 'A' + 'a';
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

bool isLetter(char c) {
    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');
}

int countVowels(const string& s) {
    int vowels = 0;
    for (char c : s) {
        if (isVowel(c)) {
            vowels++;  // viz: vowel
        }
    }
    return vowels;
}

int countConsonants(const string& s) {
    int consonants = 0;
    for (char c : s) {
        if (isLetter(c) && !isVowel(c)) {
            consonants++;  // viz: consonant
        }
    }
    return consonants;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\r') s.pop_back();
    cout << countVowels(s) << ' ' << countConsonants(s) << '\n';
    return 0;
}
