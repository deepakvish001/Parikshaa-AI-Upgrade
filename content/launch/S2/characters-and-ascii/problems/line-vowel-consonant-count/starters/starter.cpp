#include <bits/stdc++.h>
using namespace std;

// Return true if c is a, e, i, o or u, small or capital.
bool isVowel(char c) {
    // TODO: your code here
    return false;
}

// Return how many characters of s are vowels.
int countVowels(const string& s) {
    // TODO: your code here
    return 0;
}

// Return how many characters of s are letters but not vowels.
int countConsonants(const string& s) {
    // TODO: your code here
    return 0;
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
