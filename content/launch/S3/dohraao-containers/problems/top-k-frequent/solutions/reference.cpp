#include <bits/stdc++.h>
using namespace std;

// cnt: tag -> posts so far (unordered_map; cnt[w] makes a 0 for a new tag, which is what we
// want here). board: set of (-count, tag), so begin() is the most used tag and equal counts
// are in alphabetical order. A new post moves its tag: erase the old pair, insert the new.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, k;
    cin >> q >> k;
    unordered_map<string, int> cnt;
    cnt.reserve(1 << 17);
    set<pair<int, string>> board;
    string out, w;
    for (int i = 0; i < q; i++) {
        cin >> w;
        if (w != "?") {
            int c = cnt[w];
            if (c > 0) board.erase({-c, w});
            cnt[w] = c + 1;
            board.insert({-(c + 1), w});                                       // viz: count
            continue;
        }
        if (board.empty()) {
            out += "EMPTY\n";                                                  // viz: empty
            continue;
        }
        int taken = 0;
        for (auto it = board.begin(); it != board.end() && taken < k; ++it, ++taken) {
            if (taken) out += ' ';
            out += it->second + ' ' + to_string(-it->first);                   // viz: pick
        }
        out += '\n';                                                           // viz: line
    }
    cout << out;
    return 0;
}
