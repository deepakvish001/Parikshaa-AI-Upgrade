#include <bits/stdc++.h>
using namespace std;

string upperWord(const string& s) {
    string r;
    for (char c : s) r += (char)toupper((unsigned char)c);
    return r;
}

string titleWord(const string& s) {
    string r;
    for (int i = 0; i < (int)s.size(); i++) r += (char)(i == 0 ? toupper((unsigned char)s[i]) : tolower((unsigned char)s[i]));
    return r;
}

string makeCard(const string& line) {
    stringstream ss(line);
    string first, last, city;
    ss >> first >> last >> city;
    return upperWord(last) + ", " + titleWord(first) + " (" + city + ")";
}

// Wrong: after cin >> n it does NOT eat the rest of that line, so the first getline returns
// an empty line. The first card comes out as ", ()" and the last person is never read.
int main() {
    int n;
    cin >> n;
    string line;
    for (int k = 0; k < n; k++) {
        getline(cin, line);
        cout << makeCard(line) << '\n';
    }
    return 0;
}
