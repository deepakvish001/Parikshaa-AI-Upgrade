#include <bits/stdc++.h>
using namespace std;

// Return "<how many digits n has> <the sum of its digits>", like "4 10" for 2026.
// 0 has one digit. Tip: to_string(n) writes n as text, one character per digit.
string digitInfo(long long n) {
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
        long long n;
        cin >> n;
        out += digitInfo(n);
        out += '\n';
    }
    cout << out;
    return 0;
}
