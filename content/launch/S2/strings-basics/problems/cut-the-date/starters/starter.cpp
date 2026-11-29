#include <bits/stdc++.h>
using namespace std;

// s is a date written as DD-MM-YYYY. Return the same date written as YYYY/MM/DD.
string reformatDate(const string& s) {
    // TODO: your code here
    return s;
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
        out += reformatDate(s);
        out += '\n';
    }
    cout << out;
    return 0;
}
