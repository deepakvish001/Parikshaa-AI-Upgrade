#include <bits/stdc++.h>
using namespace std;

// Wrong: the loop runs while i <= n, so it also reads s[n], one box past the last character.
// Putting every character in front of r reverses the word, but s[n] lands in front of everything.
string reverseWord(const string& s) {
    int n = (int)s.size();
    string r;
    for (int i = 0; i <= n; i++) {
        r = s[i] + r;
    }
    return r;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        cout << reverseWord(s) << '\n';
    }
    return 0;
}
