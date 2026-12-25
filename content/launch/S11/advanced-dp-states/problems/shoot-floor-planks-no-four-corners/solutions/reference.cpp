#include <bits/stdc++.h>
using namespace std;

void fillColumn(int r, int h, int here, int after, int taken, int out, int upright, vector<pair<int, int>>& list) {
    if (r == h) {
        list.push_back({out, upright});
        return;
    }
    int bit = 1 << r;
    if (!(here & bit) || (taken & bit)) {
        fillColumn(r + 1, h, here, after, taken, out, upright, list);
        return;
    }
    if (after & bit) fillColumn(r + 1, h, here, after, taken, out | bit, upright, list);
    if (r + 1 < h && (here & (bit << 1)) && !(taken & (bit << 1))) fillColumn(r + 2, h, here, after, taken, out, upright | bit, list);
}

// floor[r] is row r, '.' or '#'. Return the number of valid plank layouts, mod 1000000007.
long long countFloors(int h, int w, const vector<string>& floor) {
    const long long mod = 1000000007;
    vector<int> freeCells(w + 1, 0);
    for (int c = 0; c < w; c++)
        for (int r = 0; r < h; r++)
            if (floor[r][c] == '.') freeCells[c] |= 1 << r;
    map<pair<int, int>, long long> ways, nxt;
    ways[{0, 0}] = 1;
    for (int c = 0; c < w; c++) {
        int here = freeCells[c], after = freeCells[c + 1];
        int square = here & (here >> 1) & after & (after >> 1);
        vector<vector<pair<int, int>>> found(1 << h);
        vector<bool> ready(1 << h, false);
        nxt.clear();
        for (auto& entry : ways) {
            int taken = entry.first.first, need = entry.first.second;
            if (!ready[taken]) {
                ready[taken] = true;
                fillColumn(0, h, here, after, taken, 0, 0, found[taken]);
            }
            for (auto& [out, upright] : found[taken]) {
                if (need & ~upright) continue;
                int open = square & ~upright & ~out & ~(out >> 1);
                long long& slot = nxt[{out, open}];
                slot = (slot + entry.second) % mod;
            }
        }
        ways.swap(nxt);  // viz: column
    }
    return ways.count({0, 0}) ? ways[{0, 0}] : 0;
}

int main() {
    int h, w;
    cin >> h >> w;
    vector<string> floor(h);
    for (auto& row : floor) cin >> row;
    cout << countFloors(h, w, floor) << '\n';
    return 0;
}
