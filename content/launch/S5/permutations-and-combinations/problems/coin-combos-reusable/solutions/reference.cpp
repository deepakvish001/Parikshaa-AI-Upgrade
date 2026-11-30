#include <bits/stdc++.h>
using namespace std;

int findCombos(const vector<int>& coins, int start, int left, vector<int>& cur, string& lines) {
    // Base case: nothing is left to pay, so cur is one finished combination.
    if (left == 0) {
        for (size_t i = 0; i < cur.size(); i++) {
            if (i > 0) lines += ' ';
            lines += to_string(cur[i]);
        }
        lines += '\n';  // viz: leaf
        return 1;
    }
    int ways = 0;
    // Leap of faith: the call below lists every combination that starts with cur + [coin], in order.
    for (int i = start; i < (int)coins.size(); i++) {
        int c = coins[i];
        // coins is sorted, so every coin from here on is too big as well: stop the loop.
        if (c > left) {
            break;  // viz: stop
        }
        cur.push_back(c);  // viz: pick
        // The next call starts at i, not i + 1: the same coin may be used again.
        ways += findCombos(coins, i, left - c, cur, lines);
        // Backtrack: give the coin back.
        cur.pop_back();
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, k;
    cin >> m >> k;
    vector<int> coins(m);
    for (int& c : coins) cin >> c;
    sort(coins.begin(), coins.end());
    vector<int> cur;
    string lines;
    int count = findCombos(coins, 0, k, cur, lines);
    lines += to_string(count) + "\n";
    cout << lines;
    return 0;
}
