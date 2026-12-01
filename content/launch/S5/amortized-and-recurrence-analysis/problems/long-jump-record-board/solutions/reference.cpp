#include <bits/stdc++.h>
using namespace std;

// The record board is a stack: the top is the newest entry. From bottom to top the entries
// always get strictly smaller.
vector<int> board;

// Remove every entry on top that is not longer than h, write h on top,
// and return how many entries were removed.
int addJump(int h) {
    int removed = 0;
    while (!board.empty() && board.back() <= h) {
        board.pop_back();
        removed++;  // viz: remove
    }
    board.push_back(h);  // viz: write
    return removed;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0;
    int most = 0;
    for (int i = 0; i < n; i++) {
        int h;
        cin >> h;
        int r = addJump(h);
        total += r;
        most = max(most, r);
    }
    cout << total << ' ' << most << ' ' << board.size() << '\n';
    return 0;
}
