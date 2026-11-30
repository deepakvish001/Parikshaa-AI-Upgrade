#include <bits/stdc++.h>
using namespace std;

// Odd length: one middle character. Even length: the two middle characters.
string middlePart(const string& s) {
    int n = (int)s.size();
    int mid = n / 2;
    string part;
    if (n % 2 == 1) {
        part = s.substr(mid, 1);  // viz: odd
    } else {
        part = s.substr(mid - 1, 2);  // viz: even
    }
    return part;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        cin >> s;
        string answer = middlePart(s);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
