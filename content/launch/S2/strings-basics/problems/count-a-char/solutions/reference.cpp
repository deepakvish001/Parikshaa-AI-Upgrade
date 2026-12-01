#include <bits/stdc++.h>
using namespace std;

// Walk every index of the text. Capital and small letters are different characters.
int countChar(const string& text, char c) {
    int count = 0;
    int n = (int)text.size();
    for (int i = 0; i < n; i++) {
        if (text[i] == c) {
            count++;  // viz: hit
        }
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string text;
    getline(cin, text);  // the whole line, spaces included
    char c;
    cin >> c;
    int answer = countChar(text, c);
    cout << answer << '\n';  // viz: print
    return 0;
}
