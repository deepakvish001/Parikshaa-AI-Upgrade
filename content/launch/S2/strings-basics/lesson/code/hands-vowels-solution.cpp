#include <bits/stdc++.h>
using namespace std;

// How many of a, e, i, o, u are in s (lowercase letters only).
int countVowels(const string& s) {
    int count = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        char c = s[i];
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') count++;
    }
    return count;
}

int main() {
    string s;
    cin >> s;
    cout << countVowels(s) << '\n';
    return 0;
}
