#include <bits/stdc++.h>
using namespace std;

// Wrong: never stops at 10 wickets, so balls after the side is all out still add runs, wickets
// and overs (the score can even show 12 wickets).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line, tok;
    getline(cin, line);
    stringstream ss(line);
    long long runs = 0;
    int wickets = 0, legal = 0;
    while (ss >> tok) {
        if (tok == "W") {
            wickets++;
            legal++;
        } else if (tok == "wd") {
            runs += 1;
        } else if (tok[0] == 'n') {
            runs += 1;
            if (tok.size() == 3) runs += tok[2] - '0';
        } else {
            runs += tok[0] - '0';
            legal++;
        }
    }
    cout << runs << '/' << wickets << ' ' << legal / 6 << '.' << legal % 6 << '\n';
    return 0;
}
