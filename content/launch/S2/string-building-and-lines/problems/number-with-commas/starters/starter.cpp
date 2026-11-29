#include <bits/stdc++.h>
using namespace std;

// Return x with a comma before every group of 3 digits, counted from the right:
// 1234567 gives "1,234,567" and -1000 gives "-1,000". Start from the digits of to_string(x).
string withCommas(long long x) {
    // TODO: your code here
    return "";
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
        out += withCommas(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
