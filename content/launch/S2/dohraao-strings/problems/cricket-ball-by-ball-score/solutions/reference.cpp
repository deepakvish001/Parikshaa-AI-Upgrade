#include <bits/stdc++.h>
using namespace std;

// 6 legal balls make an over; the part after the dot is the legal balls of the over being bowled.
string oversText(int legal) {
    return to_string(legal / 6) + "." + to_string(legal % 6);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    stringstream ss(line);
    string tok;
    long long runs = 0;
    int wickets = 0, legal = 0;
    while (ss >> tok) {
        if (wickets == 10) break;  // all out: the rest of the line does not count
        if (tok == "W") {
            wickets++;
            legal++;
        } else if (tok == "wd") {
            runs += 1;
        } else if (tok[0] == 'n') {
            runs += 1;                                // the no-ball itself
            if (tok.size() == 3) runs += tok[2] - '0';  // runs scored off the no-ball
        } else {
            runs += tok[0] - '0';
            legal++;
        }
        string overs = oversText(legal);  // viz: ball
    }
    cout << runs << '/' << wickets << ' ' << oversText(legal) << '\n';
    return 0;
}
