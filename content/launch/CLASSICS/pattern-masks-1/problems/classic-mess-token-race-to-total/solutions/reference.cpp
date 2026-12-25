#include <bits/stdc++.h>
using namespace std;

static char memo[1 << 20];  // 0 unknown, 1 win, 2 lose
static bool win(int m, int used, int need) {
    if (memo[used]) return memo[used] == 1;
    bool res = false;
    for (int x = 1; x <= m && !res; x++) {
        int bit = 1 << (x - 1);
        if (used & bit) continue;
        if (x >= need || !win(m, used | bit, need - x)) res = true;
    }
    memo[used] = res ? 1 : 2;  // viz: save
    return res;
}
// Return true if the first player can force a win.
bool canWin(int m, int target) {
    if (m * (m + 1) / 2 < target) return false;
    return win(m, 0, target);
}

int main() {
    int m, target;
    cin >> m >> target;
    cout << (canWin(m, target) ? "YES" : "NO") << '\n';
    return 0;
}
