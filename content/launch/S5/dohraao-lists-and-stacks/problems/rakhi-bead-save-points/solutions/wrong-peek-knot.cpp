#include <bits/stdc++.h>
using namespace std;

// Goes back to the newest knot but never removes it (back() without pop_back()),
// so the next B goes back to the same knot again instead of the one below it.
vector<int> beads, knots;
int cnt[100001];
int distinct = 0;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int i = 0; i < q; i++) {
        char cmd;
        cin >> cmd;
        if (cmd == '+') {
            int c;
            cin >> c;
            beads.push_back(c);
            if (++cnt[c] == 1) distinct++;
        } else if (cmd == 'S') {
            knots.push_back((int)beads.size());
        } else if (cmd == 'B') {
            if (knots.empty()) continue;
            int mark = knots.back();
            while ((int)beads.size() > mark) {
                int c = beads.back();
                beads.pop_back();
                if (--cnt[c] == 0) distinct--;
            }
        } else {
            out += to_string(distinct);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
