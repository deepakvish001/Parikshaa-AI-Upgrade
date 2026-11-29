#include <bits/stdc++.h>
using namespace std;

// The next letter of c, and after 'z' comes 'a'.
char nextLetter(char c) {
    return (char)('a' + (c - 'a' + 1) % 26);
}

int main() {
    string s;
    cin >> s;                       // one word of lowercase letters
    for (char &c : s) c = nextLetter(c);
    cout << s << '\n';
    return 0;
}
