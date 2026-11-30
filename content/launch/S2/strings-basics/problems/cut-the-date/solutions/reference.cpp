#include <bits/stdc++.h>
using namespace std;

// s is DD-MM-YYYY: day at indexes 0-1, month at 3-4, year at 6-9.
// substr(start, length): the second number is HOW MANY characters.
string reformatDate(const string& s) {
    string day = s.substr(0, 2);
    string month = s.substr(3, 2);
    string year = s.substr(6, 4);  // viz: cut
    return year + "/" + month + "/" + day;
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
        string answer = reformatDate(s);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
