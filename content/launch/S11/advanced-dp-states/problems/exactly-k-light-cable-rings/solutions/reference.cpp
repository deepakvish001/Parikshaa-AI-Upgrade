#include <bits/stdc++.h>
using namespace std;

// Return the number of ways modulo 998244353.
int countRings(int h, int w, int k, const vector<string>& floor) {
    const int MOD = 998244353;
    unordered_map<long long, int> ways, nxt;
    ways[0] = 1;
    for (int r = 0; r < h; r++) {
        nxt.clear();
        for (auto& [key, v] : ways) nxt[((key >> 5) << 7) | (key & 31)] = v;
        ways.swap(nxt);
        for (int c = 0; c < w; c++) {
            bool free = floor[r][c] == '.';
            bool right = c + 1 < w && floor[r][c + 1] == '.';
            bool down = r + 1 < h && floor[r + 1][c] == '.';
            int shift = 2 * c + 5;
            nxt.clear();
            auto put = [&](long long key, int value) {
                int& to = nxt[key];
                to = (to + value) % MOD;
            };
            for (auto& [key, value] : ways) {
                long long x = key >> shift & 3, y = key >> (shift + 2) & 3;
                long long base = key - (x << shift) - (y << (shift + 2));
                if (!free) {
                    if (!x && !y) put(base, value);
                } else if (!x && !y) {
                    if (right && down) put(base + (1LL << shift) + (2LL << (shift + 2)), value);
                } else if (!x || !y) {
                    if (down) put(base + ((x + y) << shift), value);
                    if (right) put(base + ((x + y) << (shift + 2)), value);
                } else if (x == 1 && y == 1) {
                    int depth = 1, at = shift + 2;
                    while (depth) {
                        at += 2;
                        int plug = base >> at & 3;
                        depth += (plug == 1) - (plug == 2);
                    }
                    put(base - (1LL << at), value);
                } else if (x == 2 && y == 2) {
                    int depth = 1, at = shift;
                    while (depth) {
                        at -= 2;
                        int plug = base >> at & 3;
                        depth += (plug == 2) - (plug == 1);
                    }
                    put(base + (1LL << at), value);
                } else if (x == 2) {
                    put(base, value);
                } else if ((key & 31) < k) {
                    put(base + 1, value);  // the two ends of one cable meet: a ring closes
                }
            }
            ways.swap(nxt);  // viz: tile
        }
    }
    auto it = ways.find(k);
    return it == ways.end() ? 0 : it->second;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w, k;
    cin >> h >> w >> k;
    vector<string> floor(h);
    for (auto& row : floor) cin >> row;
    cout << countRings(h, w, k, floor) << '\n';
    return 0;
}
