#include <bits/stdc++.h>
using namespace std;

// How many of the bits 0 .. n - 1 of mask are 1 (how many students are in the team).
int countBits(int mask, int n) {
    int ones = 0;
    for (int i = 0; i < n; i++)
        if ((mask >> i) & 1) ones++;
    return ones;
}

// The mask in decimal, then the name of every student whose bit is 1, from bit 0 up.
string teamLine(int mask, const vector<string>& names) {
    string line = to_string(mask);
    for (int i = 0; i < (int)names.size(); i++)
        if ((mask >> i) & 1) line += " " + names[i];
    return line;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<string> names(n);
    for (auto& s : names) cin >> s;
    string out;
    int teams = 0;
    // Every mask from 0 to 2^n - 1, the full mask included, is one subset of the students.
    for (int mask = 0; mask < (1 << n); mask++) {
        int ones = countBits(mask, n);  // viz: check
        if (ones == k) {
            out += teamLine(mask, names) + "\n";  // viz: team
            teams++;
        }
    }
    out += to_string(teams) + "\n";
    cout << out;
    return 0;
}
