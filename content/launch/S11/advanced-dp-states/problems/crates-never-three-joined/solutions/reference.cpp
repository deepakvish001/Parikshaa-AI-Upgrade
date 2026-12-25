#include <bits/stdc++.h>
using namespace std;

pair<int, int> placeCrates(const vector<string>& grid) {
    const int MOD = 1000000007;
    int w = grid[0].size(), size = 1 << (2 * w);
    vector<int> best(size, -1), ways(size, 0), nb(size, -1), nw(size, 0);
    best[0] = 0;
    ways[0] = 1;
    for (const string& row : grid) {
        for (int c = 0; c < w; c++) {
            int shift = 2 * c;
            fill(nb.begin(), nb.end(), -1);
            auto put = [&](int key, int total, int count) {
                if (nb[key] < total) nb[key] = total, nw[key] = count;
                else if (nb[key] == total) nw[key] = (nw[key] + count) % MOD;
            };
            for (int state = 0; state < size; state++) {
                if (best[state] < 0) continue;
                int above = state >> shift & 3;
                int left = c ? state >> (shift - 2) & 3 : 0;
                int cleared = state & ~(3 << shift);
                put(cleared, best[state], ways[state]);
                if (row[c] == '.' && above != 2 && left != 2 && !(above && left)) {
                    int key = left ? (cleared & ~(3 << (shift - 2))) | (10 << (shift - 2))
                                   : cleared | ((above ? 2 : 1) << shift);
                    put(key, best[state] + 1, ways[state]);
                }
            }
            best.swap(nb);
            ways.swap(nw);  // viz: cell
        }
    }
    int top = *max_element(best.begin(), best.end()), total = 0;
    for (int state = 0; state < size; state++)
        if (best[state] == top) total = (total + ways[state]) % MOD;
    return {top, total};
}

int main() {
    int h, w;
    cin >> h >> w;
    vector<string> grid(h);
    for (auto& row : grid) cin >> row;
    auto [top, total] = placeCrates(grid);
    cout << top << ' ' << total << '\n';
    return 0;
}
