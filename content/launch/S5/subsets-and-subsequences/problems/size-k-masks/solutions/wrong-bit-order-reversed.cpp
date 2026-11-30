#include <bits/stdc++.h>
using namespace std;

int countBits(int mask, int n) {
    int ones = 0;
    for (int i = 0; i < n; i++)
        if ((mask >> i) & 1) ones++;
    return ones;
}

// Wrong: reads the mask the way it is written on paper, left to right, so student 0 is
// taken as the HIGHEST bit (bit n - 1). The statement says student i is bit i.
// The masks and the count are right, but the names on each line belong to other students.
string teamLine(int mask, const vector<string>& names) {
    int n = names.size();
    string line = to_string(mask);
    for (int i = 0; i < n; i++)
        if ((mask >> (n - 1 - i)) & 1) line += " " + names[i];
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
    for (int mask = 0; mask < (1 << n); mask++) {
        if (countBits(mask, n) == k) {
            out += teamLine(mask, names) + "\n";
            teams++;
        }
    }
    out += to_string(teams) + "\n";
    cout << out;
    return 0;
}
