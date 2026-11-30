#include <bits/stdc++.h>
using namespace std;

// Bug: ask reads with box[t]. For a name that is not in the map, operator[] inserts it with the
// count 0. The printed 0 is right, but kinds = box.size() now counts that empty name too.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    unordered_map<string, int> box;
    string out, cmd, t;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "give") {
            int x;
            cin >> t >> x;
            box[t] += x;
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
            out += to_string(got) + '\n';
        } else if (cmd == "ask") {
            cin >> t;
            out += to_string(box[t]) + '\n';
        } else {
            out += to_string(box.size()) + '\n';
        }
    }
    cout << out;
    return 0;
}
