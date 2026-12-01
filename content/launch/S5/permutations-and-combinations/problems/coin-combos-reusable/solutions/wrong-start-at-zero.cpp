#include <bits/stdc++.h>
using namespace std;

int findCombos(const vector<int>& coins, int left, vector<int>& cur, string& lines) {
    if (left == 0) {
        for (size_t i = 0; i < cur.size(); i++) {
            if (i > 0) lines += ' ';
            lines += to_string(cur[i]);
        }
        lines += '\n';
        return 1;
    }
    int ways = 0;
    // Wrong: every call tries all coins from the smallest again (no start index),
    // so 2 3 and 3 2 are both printed: orders of the same coins, not combinations.
    for (int i = 0; i < (int)coins.size(); i++) {
        int c = coins[i];
        if (c > left) break;
        cur.push_back(c);
        ways += findCombos(coins, left - c, cur, lines);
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
    int count = findCombos(coins, k, cur, lines);
    lines += to_string(count) + "\n";
    cout << lines;
    return 0;
}
