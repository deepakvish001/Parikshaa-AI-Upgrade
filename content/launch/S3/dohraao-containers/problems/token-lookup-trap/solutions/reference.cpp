#include <bits/stdc++.h>
using namespace std;

// box: token name -> count. Rule: a key stays in the map only while its count is at least 1,
// so box.size() is the number of kinds. Only give writes with box[t]; every read uses find(),
// because box[t] on a missing key quietly inserts it with the count 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    unordered_map<string, int> box;
    box.reserve(1 << 17);
    string out, cmd, t;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "give") {
            int x;
            cin >> t >> x;
            box[t] += x;                                                       // viz: give
        } else if (cmd == "take") {
            int x;
            cin >> t >> x;
            auto it = box.find(t);
            int got = 0;
            if (it != box.end()) {
                got = min(it->second, x);
                it->second -= got;
                if (it->second == 0) box.erase(it);
            }
            out += to_string(got) + '\n';                                      // viz: take
        } else if (cmd == "ask") {
            cin >> t;
            auto it = box.find(t);
            out += to_string(it == box.end() ? 0 : it->second) + '\n';         // viz: ask
        } else {
            out += to_string(box.size()) + '\n';                               // viz: kinds
        }
    }
    cout << out;
    return 0;
}
