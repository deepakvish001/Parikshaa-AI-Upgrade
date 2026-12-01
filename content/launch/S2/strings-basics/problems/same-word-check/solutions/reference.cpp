#include <bits/stdc++.h>
using namespace std;

// In C++, == on two strings compares their text, letter by letter.
bool sameWord(const string& a, const string& b) {
    return a == b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string a, b;
        cin >> a >> b;
        bool same = sameWord(a, b);  // viz: check
        string answer = same ? "SAME" : "DIFFERENT";
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
