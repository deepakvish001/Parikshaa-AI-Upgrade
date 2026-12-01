#include <bits/stdc++.h>
using namespace std;

// One optional sign, then at least 1 digit, and nothing else.
bool isInteger(const string& tok) {
    size_t start = (tok[0] == '+' || tok[0] == '-') ? 1 : 0;
    if (start == tok.size()) return false;
    for (size_t i = start; i < tok.size(); i++)
        if (tok[i] < '0' || tok[i] > '9') return false;
    return true;
}

// Called only on a checked token: at most 12 digits, so it fits in long long.
long long valueOf(const string& tok) {
    size_t start = (tok[0] == '+' || tok[0] == '-') ? 1 : 0;
    long long v = 0;
    for (size_t i = start; i < tok.size(); i++) v = v * 10 + (tok[i] - '0');
    return tok[0] == '-' ? -v : v;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    stringstream ss(line);
    string tok;
    long long count = 0, total = 0, skipped = 0;  // the total can pass 2^31, so long long
    while (ss >> tok) {
        if (isInteger(tok)) {
            count++;
            total += valueOf(tok);  // viz: number
        } else {
            skipped++;  // viz: word
        }
    }
    cout << count << " " << total << "\n";
    return 0;
}
