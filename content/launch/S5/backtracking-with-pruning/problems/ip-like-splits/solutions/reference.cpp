#include <bits/stdc++.h>
using namespace std;

// part: how many numbers are placed already; pos: where the next number starts.
void place(int part, int pos, const string& s, vector<string>& cur, vector<string>& found) {
    int n = s.size();
    if (part == 4) {
        // Base case: four numbers; a code only if every digit is used.
        if (pos == n) found.push_back(cur[0] + "." + cur[1] + "." + cur[2] + "." + cur[3]);  // viz: found
        return;
    }
    int left = 4 - part;
    int rest = n - pos;
    // Prune: every number left needs 1 to 3 digits.
    if (rest < left || rest > 3 * left) return;  // viz: prune
    for (int size = 1; size <= 3; size++) {
        if (pos + size > n) break;
        string piece = s.substr(pos, size);
        // No leading zeros: after a 0, a longer piece also starts with 0.
        if (size > 1 && piece[0] == '0') break;
        // At most 255: a longer piece is even bigger.
        if (stoi(piece) > 255) break;
        cur.push_back(piece);
        place(part + 1, pos + size, s, cur, found);
        cur.pop_back();
    }
}

vector<string> findCodes(const string& s) {
    vector<string> cur, found;
    place(0, 0, s, cur, found);
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        cin >> s;
        vector<string> found = findCodes(s);
        for (const string& c : found) {
            out += c;
            out += '\n';
        }
        out += to_string(found.size());
        out += '\n';
    }
    cout << out;
    return 0;
}
