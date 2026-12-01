#include <bits/stdc++.h>
using namespace std;

// Write x with a comma before every group of 3 digits, counted from the right.
string withCommas(long long x) {
    string s = to_string(x);
    string sign = "";
    if (s[0] == '-') {
        sign = "-";
        s = s.substr(1);
    }
    int size = (int)s.size();
    string r = sign;
    for (int i = 0; i < size; i++) {
        if (i > 0 && (size - i) % 3 == 0) {
            r += ',';  // viz: comma
        }
        r += s[i];
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long x;
        cin >> x;
        string answer = withCommas(x);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
