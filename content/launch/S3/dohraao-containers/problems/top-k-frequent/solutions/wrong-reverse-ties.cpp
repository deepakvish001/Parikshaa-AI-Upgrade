#include <bits/stdc++.h>
using namespace std;

// Bug: the board is a set of (count, tag) read from the back with rbegin(). The largest count
// does come first, but among equal counts the back of the set holds the tag that is LAST in
// the alphabet, so ties come out in reverse alphabetical order.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, k;
    cin >> q >> k;
    unordered_map<string, int> cnt;
    set<pair<int, string>> board;
    string out, w;
    for (int i = 0; i < q; i++) {
        cin >> w;
        if (w != "?") {
            int c = cnt[w];
            if (c > 0) board.erase({c, w});
            cnt[w] = c + 1;
            board.insert({c + 1, w});
            continue;
        }
        if (board.empty()) {
            out += "EMPTY\n";
            continue;
        }
        int taken = 0;
        for (auto it = board.rbegin(); it != board.rend() && taken < k; ++it, ++taken) {
            if (taken) out += ' ';
            out += it->second + ' ' + to_string(it->first);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
