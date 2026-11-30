#include <bits/stdc++.h>
using namespace std;

// Wrong: takes % 26 of the code c + 1 instead of the position c - 'a' + 1,
// so 'a' (97 + 1 = 98, 98 % 26 = 20) becomes 'u'.
char nextLetter(char c) {
    return (char)((c + 1) % 26 + 'a');
}

int main() {
    string s;
    cin >> s;
    for (char &c : s) c = nextLetter(c);
    cout << s << '\n';
    return 0;
}
