#include <bits/stdc++.h>
using namespace std;

// Wrong: writes the Java habit substr(start, END). In C++ the second number is a LENGTH,
// so substr(3, 5) takes 5 characters, "MM-YY", and the output is YYYY/MM-YY/DD.
// (substr(6, 10) happens to work, because it simply stops at the end of the string.)
string reformatDate(const string& s) {
    string day = s.substr(0, 2);
    string month = s.substr(3, 5);
    string year = s.substr(6, 10);
    return year + "/" + month + "/" + day;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        cout << reformatDate(s) << '\n';
    }
    return 0;
}
