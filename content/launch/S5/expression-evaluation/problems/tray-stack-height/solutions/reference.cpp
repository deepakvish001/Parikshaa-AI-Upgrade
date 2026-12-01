#include <bits/stdc++.h>
using namespace std;

int slotsNeeded(const string& s) {
    // We never need the values themselves: only how many are on the stack.
    int height = 0;
    int best = 0;
    for (char c : s) {
        if (c == '+' || c == '-' || c == '*' || c == '/') {
            if (height < 2) {
                return -1;  // viz: bad
            }
            // The operator pops two values and pushes one result.
            height -= 1;
        } else {
            height += 1;
            best = max(best, height);  // viz: push
        }
    }
    if (height != 1) {
        return -1;  // viz: bad
    }
    int result = best;  // viz: done
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out, s;
    for (int q = 0; q < t; q++) {
        cin >> s;
        int r = slotsNeeded(s);
        out += (r == -1 ? string("INVALID") : to_string(r));
        out += '\n';
    }
    cout << out;
    return 0;
}
