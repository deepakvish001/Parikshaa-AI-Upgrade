#include <bits/stdc++.h>
using namespace std;

// A number becomes letters and letters become a number, returned as a string.
string convert(const string& token) {
    if (isdigit((unsigned char)token[0])) {
        long long left = stoll(token);
        string out;
        while (left > 0) {
            left--;
            out += char('A' + left % 26);  // viz: letter
            left /= 26;
        }
        reverse(out.begin(), out.end());
        return out;
    }
    long long value = 0;
    for (char ch : token) {
        value = value * 26 + (ch - 'A' + 1);  // viz: digit
    }
    return to_string(value);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        string token;
        cin >> token;
        cout << convert(token) << '\n';
    }
    return 0;
}
