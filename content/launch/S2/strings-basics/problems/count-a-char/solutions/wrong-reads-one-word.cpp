#include <bits/stdc++.h>
using namespace std;

// Wrong: reads the text with cin >>, which stops at the first space. Only the first word is
// counted, and the next cin >> c takes the first letter of the second word as c.
int countChar(const string& text, char c) {
    int count = 0;
    for (int i = 0; i < (int)text.size(); i++) {
        if (text[i] == c) count++;
    }
    return count;
}

int main() {
    string text;
    cin >> text;
    char c;
    cin >> c;
    cout << countChar(text, c) << '\n';
    return 0;
}
