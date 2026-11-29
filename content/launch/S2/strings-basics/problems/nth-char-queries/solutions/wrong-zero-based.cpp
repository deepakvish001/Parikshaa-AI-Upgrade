#include <bits/stdc++.h>
using namespace std;

// Wrong: treats the query as a 0-based index, so it prints the character one place too far
// to the right, and calls position n OUT although it is the last character.
string nthChar(const string& s, int i) {
    int n = (int)s.size();
    if (i >= n) return "OUT";
    return string(1, s[i]);
}

int main() {
    string s;
    int q;
    cin >> s >> q;
    while (q--) {
        int i;
        cin >> i;
        cout << nthChar(s, i) << '\n';
    }
    return 0;
}
