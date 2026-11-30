#include <bits/stdc++.h>
using namespace std;

// Wrong: counts the groups of 3 from the LEFT (a comma after every 3 digits read),
// so 1234 becomes 123,4 instead of 1,234.
string withCommas(long long x) {
    string s = to_string(x);
    string r = "";
    if (s[0] == '-') {
        r = "-";
        s = s.substr(1);
    }
    for (int i = 0; i < (int)s.size(); i++) {
        if (i > 0 && i % 3 == 0) r += ',';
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
        out += withCommas(x) + "\n";
    }
    cout << out;
    return 0;
}
