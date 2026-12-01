#include <bits/stdc++.h>
using namespace std;

// Add two numbers given as digit strings, from the right, with a carry.
// r holds the digits of the sum in reverse order; it is cut and reversed once at the end.
string addStrings(const string& a, const string& b) {
    int i = (int)a.size() - 1;
    int j = (int)b.size() - 1;
    int carry = 0;
    string r;
    while (i >= 0 || j >= 0 || carry > 0) {
        int d = carry;
        if (i >= 0) {
            d += a[i] - '0';
            i--;
        }
        if (j >= 0) {
            d += b[j] - '0';
            j--;
        }
        r += (char)('0' + d % 10);  // viz: digit
        carry = d / 10;
    }
    while (r.size() > 1 && r.back() == '0') r.pop_back();
    reverse(r.begin(), r.end());
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string a, b, out;
    while (t--) {
        cin >> a >> b;
        string answer = addStrings(a, b);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
