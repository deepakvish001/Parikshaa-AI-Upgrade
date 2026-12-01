#include <bits/stdc++.h>
using namespace std;

// beads is a stack: the string, first bead at the bottom, the newest bead on top.
// knots is a second stack: each save point is the length of the string when it was tied.
// cnt[c] is how many beads of colour c are on the string; distinct counts the colours with cnt > 0.
const int MAXC = 100000;
vector<int> beads;
vector<int> knots;
int cnt[MAXC + 1];
int distinct = 0;

void addBead(int c) {
    beads.push_back(c);
    cnt[c]++;
    if (cnt[c] == 1) distinct++;  // a colour that was not on the string before
    size_t n = beads.size();  // viz: add
    (void)n;
}

void savePoint() {
    knots.push_back((int)beads.size());  // viz: save
}

void goBack() {
    if (knots.empty()) return;  // no save point: nothing happens
    int mark = knots.back();  // the newest knot is used up
    knots.pop_back();
    // Each bead is taken off at most once in the whole run, so all goBack calls together are O(q).
    while ((int)beads.size() > mark) {
        int c = beads.back();
        beads.pop_back();
        cnt[c]--;
        if (cnt[c] == 0) distinct--;  // the last bead of this colour is gone
    }
    size_t n = beads.size();  // viz: back
    (void)n;
}

int colourCount() {
    return distinct;  // viz: ask
}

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
            addBead(c);
        } else if (cmd == 'S') {
            savePoint();
        } else if (cmd == 'B') {
            goBack();
        } else {
            out += to_string(colourCount());
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
