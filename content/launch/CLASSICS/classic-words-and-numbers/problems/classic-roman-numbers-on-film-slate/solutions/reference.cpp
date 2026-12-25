#include <bits/stdc++.h>
using namespace std;

int worth(char letter) {
    switch (letter) {
        case 'I': return 1;
        case 'V': return 5;
        case 'X': return 10;
        case 'L': return 50;
        case 'C': return 100;
        case 'D': return 500;
        default: return 1000;
    }
}

// A number becomes a numeral and a numeral becomes a number, returned as a string.
string convert(const string& token) {
    if (isdigit((unsigned char)token[0])) {
        int left = stoi(token);
        const int value[] = {1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1};
        const char* letters[] = {"M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"};
        string out;
        for (int k = 0; k < 13; k++) {
            while (left >= value[k]) {
                out += letters[k];  // viz: write
                left -= value[k];
            }
        }
        return out;
    }
    int total = 0;
    for (size_t i = 0; i < token.size(); i++) {
        if (i + 1 < token.size() && worth(token[i]) < worth(token[i + 1])) {
            total -= worth(token[i]);  // viz: minus
        } else {
            total += worth(token[i]);  // viz: plus
        }
    }
    return to_string(total);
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
