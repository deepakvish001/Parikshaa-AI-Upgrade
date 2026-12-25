#include <bits/stdc++.h>
using namespace std;

// Return the number of pavings modulo 1000000007.
long long countPavings(int r, int c, const vector<string>& grid) {
    const int mod = 1000000007;
    int power[10] = {1};
    for (int j = 1; j <= c; j++) power[j] = power[j - 1] * 3;
    int states = power[c] * 2;
    vector<int> ways(states, 0), nxt(states, 0);
    ways[0] = 1;
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            bool isFree = grid[i][j] == '.';
            bool left = j > 0 && isFree && grid[i][j - 1] == '.';
            bool block = i > 0 && left && grid[i - 1][j] == '.' && grid[i - 1][j - 1] == '.';
            bool down = i + 1 < r && grid[i + 1][j] == '.';
            int unit = power[j];
            fill(nxt.begin(), nxt.end(), 0);
            auto add = [&](int to, int value) {
                nxt[to] += value;
                if (nxt[to] >= mod) nxt[to] -= mod;
            };
            for (int key = 0; key < states; key++) {
                int value = ways[key];
                if (value == 0) continue;
                int code = key >> 1;
                bool up = j > 0 && (key & 1);
                int old = code / unit % 3;
                int base = code - old * unit;
                if (!isFree) {
                    add(base * 2, value);
                } else if (old == 1) {
                    add(base * 2 + 1, value);
                } else {
                    if (!block || up || old == 2) {
                        add(base * 2, value);
                        if (down) add((base + unit) * 2, value);
                    }
                    if (left && !up && code / power[j - 1] % 3 == 0) add((base + 2 * unit) * 2, value);
                }
            }
            ways.swap(nxt);  // viz: cell
        }
    }
    long long total = 0;
    for (int value : ways) total = (total + value) % mod;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    cout << countPavings(r, c, grid) << '\n';
    return 0;
}
