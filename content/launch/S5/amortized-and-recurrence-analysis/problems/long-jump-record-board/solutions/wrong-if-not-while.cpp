#include <bits/stdc++.h>
using namespace std;

vector<int> board;

// Bug: "if" instead of "while", so a jump removes at most one entry.
int addJump(int h) {
    int removed = 0;
    if (!board.empty() && board.back() <= h) {
        board.pop_back();
        removed++;
    }
    board.push_back(h);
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
