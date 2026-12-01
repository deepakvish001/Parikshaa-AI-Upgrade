#include <bits/stdc++.h>
using namespace std;

// An action is a number: 0..6 = that many runs, 7 = a wicket.
const int OUT = 7;
int score = 0, wk = 0;
vector<int> undoSt;  // actions that can be undone; back() is the newest
vector<int> redoSt;  // actions that were undone and can be done again

// Do the action (sign = 1) or reverse it (sign = -1).
void applyAction(int a, int sign) {
    if (a == OUT) wk += sign;
    else score += sign * a;
}

void newAction(int a) {
    applyAction(a, 1);
    undoSt.push_back(a);
    redoSt.clear();  // viz: do
}

void undo() {
    if (undoSt.empty()) return;  // viz: none
    int a = undoSt.back();
    undoSt.pop_back();
    applyAction(a, -1);
    redoSt.push_back(a);  // viz: undo
}

void redo() {
    if (redoSt.empty()) return;  // viz: none
    int a = redoSt.back();
    redoSt.pop_back();
    applyAction(a, 1);
    undoSt.push_back(a);  // viz: redo
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string cmd;
        cin >> cmd;
        if (cmd == "run") {
            int x;
            cin >> x;
            newAction(x);
        } else if (cmd == "out") {
            newAction(OUT);
        } else if (cmd == "undo") {
            undo();
        } else {
            redo();
        }
        out += to_string(score);
        out += '/';
        out += to_string(wk);
        out += '\n';
    }
    cout << out;
    return 0;
}
