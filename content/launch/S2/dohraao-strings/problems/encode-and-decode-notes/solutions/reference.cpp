#include <bits/stdc++.h>
using namespace std;

// Runs with i and j: j walks to the end of the run that starts at i.
string encode(const string& word) {
    string parts;
    size_t i = 0;
    while (i < word.size()) {
        size_t j = i;
        while (j < word.size() && word[j] == word[i]) j++;
        size_t run = j - i;
        string piece(1, word[i]);
        if (run > 1) piece += to_string(run);
        parts += piece;  // viz: run
        i = j;
    }
    return parts;
}

// Read a letter, then all the digits after it as one number; no digits means 1.
string decode(const string& code) {
    string parts;
    size_t i = 0;
    while (i < code.size()) {
        char letter = code[i];
        i++;
        long long num = 0;
        while (i < code.size() && code[i] >= '0' && code[i] <= '9') {
            num = num * 10 + (code[i] - '0');
            i++;
        }
        if (num == 0) num = 1;
        parts.append(num, letter);  // viz: piece
    }
    return parts;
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
        out += (op == "E") ? encode(text) : decode(text);
        out += '\n';
    }
    cout << out;
    return 0;
}
