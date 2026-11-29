#include <bits/stdc++.h>
using namespace std;

// stoll reads the digits into a 64-bit number and drops the leading zeros;
// to_string writes the number back as text.
string cleanAndDouble(const string& s) {
    long long value = stoll(s);  // viz: parse
    long long doubled = value * 2;  // viz: double
    return to_string(value) + " " + to_string(doubled);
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
        string answer = cleanAndDouble(s);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
