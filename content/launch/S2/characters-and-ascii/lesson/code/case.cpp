#include <bits/stdc++.h>
using namespace std;

// Change one letter's case by hand, using the gap 'a' - 'A' = 32.
char flipCase(char c) {
    if (c >= 'a' && c <= 'z') return c - 'a' + 'A';
    if (c >= 'A' && c <= 'Z') return c - 'A' + 'a';
    return c;   // digits, spaces and signs stay as they are
}

int main() {
    string s = "Hello, Delhi 2026!";
    for (char c : s) cout << flipCase(c);
    cout << '\n';
    // The library does the same one letter at a time; it returns an int, so cast it.
    cout << (char)toupper('q') << (char)tolower('Q') << '\n';
    return 0;
}
