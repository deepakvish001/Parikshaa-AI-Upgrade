#include <bits/stdc++.h>
using namespace std;

// stickers holds {x, y}. Return how many to add.
int stickersNeeded(int cx, int cy, const vector<pair<int, int>>& stickers) {
    set<pair<int, int>> filled;
    for (auto [x, y] : stickers) filled.insert({x - cx, y - cy});
    int added = 0;
    for (auto [x, y] : stickers) {
        int dx = x - cx, dy = y - cy, fresh = 0;
        for (int turn = 0; turn < 3; turn++) {
            int old = dx;
            dx = -dy;
            dy = old;
            if (filled.insert({dx, dy}).second) fresh++;
        }
        added += fresh;  // viz: turn
    }
    return added;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, cx, cy;
    cin >> n >> cx >> cy;
    vector<pair<int, int>> stickers(n);
    for (auto& s : stickers) cin >> s.first >> s.second;
    cout << stickersNeeded(cx, cy, stickers) << '\n';
    return 0;
}
