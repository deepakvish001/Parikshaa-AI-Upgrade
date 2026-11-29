#include <bits/stdc++.h>
using namespace std;

// Return how many times the character c appears in text (case-sensitive).
int countChar(const string& text, char c) {
    // TODO: your code here
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string text;
    getline(cin, text);  // the whole line, spaces included
    char c;
    cin >> c;
    cout << countChar(text, c) << '\n';
    return 0;
}
