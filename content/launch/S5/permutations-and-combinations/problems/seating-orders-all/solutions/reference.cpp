#include <bits/stdc++.h>
using namespace std;

int seatAll(const vector<string>& names, vector<bool>& used, vector<int>& cur, string& lines) {
    int n = names.size();
    // Base case: every chair has a guest, so cur is one finished order.
    if ((int)cur.size() == n) {
        for (int k = 0; k < n; k++) {
            if (k > 0) lines += ' ';
            lines += names[cur[k]];
        }
        lines += '\n';  // viz: leaf
        return 1;
    }
    int ways = 0;
    // Leap of faith: the call below lists every order of the free guests after cur, in order.
    // Try the free guests on the next chair in input order: guest 0 first, then guest 1, ...
    for (int g = 0; g < n; g++) {
        if (used[g]) continue;
        used[g] = true;
        cur.push_back(g);  // viz: place
        ways += seatAll(names, used, cur, lines);
        // Backtrack: take the guest off the chair and mark them free again.
        cur.pop_back();
        used[g] = false;  // viz: back
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    for (auto& s : names) cin >> s;
    vector<bool> used(n, false);
    vector<int> cur;
    string lines;
    int count = seatAll(names, used, cur, lines);
    lines += to_string(count) + "\n";
    cout << lines;
    return 0;
}
