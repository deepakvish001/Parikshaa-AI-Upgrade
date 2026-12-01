#include <bits/stdc++.h>
using namespace std;

// Wrong: c ^ 32 flips the case of a letter, but it also changes every other character:
// a space (32) becomes code 0, and the digit '4' (52) becomes code 20.
int main() {
    string s;
    getline(cin, s);
    for (char &c : s) c = (char)(c ^ 32);
    cout << s << '\n';
    return 0;
}
