#include <bits/stdc++.h>
using namespace std;

int paintFrom(int pos, const string& colours, const string& pattern, string& cur, string& lines) {
    int n = pattern.size();
    // Base case: every stall has a colour, and every pair of neighbours was checked on the way.
    if (pos == n) {
        lines += cur;
        lines += '\n';  // viz: leaf
        return 1;
    }
    int ways = 0;
    // A pre-coloured stall has one choice; a free stall '?' tries every colour in the given order.
    string choices = pattern[pos] == '?' ? colours : string(1, pattern[pos]);
    for (char x : choices) {
        // Check at once: the left neighbour is already painted, so a clash cuts this whole branch.
        if (pos > 0 && cur[pos - 1] == x) continue;
        cur.push_back(x);  // viz: place
        ways += paintFrom(pos + 1, colours, pattern, cur, lines);
        // Backtrack: take the colour off the stall again.
        cur.pop_back();  // viz: back
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    string colours, pattern;
    cin >> n >> c >> colours >> pattern;
    string cur, lines;
    int count = paintFrom(0, colours, pattern, cur, lines);
    lines += to_string(count) + "\n";
    cout << lines;
    return 0;
}
