#include <bits/stdc++.h>
using namespace std;

// Bug: the right answers, the wrong container. The names sit in a vector of (name, count)
// pairs, and every give, take and ask walks the vector from the start to find the name:
// O(d) per command for d different names, about 2 · 10^9 string compares on the big tests.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<string, int>> box;
    int kinds = 0;
    string out, cmd, t;
    auto find = [&](const string& name) -> int {
        for (size_t k = 0; k < box.size(); k++)
            if (box[k].first == name) return (int)k;
        return -1;
    };
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "kinds") {
            out += to_string(kinds) + '\n';
            continue;
        }
        cin >> t;
        int k = find(t);
        if (cmd == "ask") {
            out += to_string(k < 0 ? 0 : box[k].second) + '\n';
            continue;
        }
        int x;
        cin >> x;
        if (k < 0) {
            box.push_back({t, 0});
            k = (int)box.size() - 1;
        }
        if (cmd == "give") {
            if (box[k].second == 0) kinds++;
            box[k].second += x;
        } else {
            int got = min(box[k].second, x);
            if (got > 0 && got == box[k].second) kinds--;
            box[k].second -= got;
            out += to_string(got) + '\n';
        }
    }
    cout << out;
    return 0;
}
