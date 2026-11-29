#include <bits/stdc++.h>
using namespace std;

// Wrong: when decoding, reads only one digit after a letter, so in "p12" the count is 1 and
// the '2' is then taken as a letter of its own. Encoding is correct.
string encode(const string& w) {
    string s;
    size_t i = 0;
    while (i < w.size()) {
        size_t j = i;
        while (j < w.size() && w[j] == w[i]) j++;
        s += w[i];
        if (j - i > 1) s += to_string(j - i);
        i = j;
    }
    return s;
}

string decode(const string& c) {
    string s;
    size_t i = 0;
    while (i < c.size()) {
        char letter = c[i++];
        int num = 1;
        if (i < c.size() && isdigit((unsigned char)c[i])) num = c[i++] - '0';
        s.append(num, letter);
    }
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int k = 0; k < t; k++) {
        string op, text;
        cin >> op >> text;
        out += (op == "E" ? encode(text) : decode(text)) + '\n';
    }
    cout << out;
    return 0;
}
