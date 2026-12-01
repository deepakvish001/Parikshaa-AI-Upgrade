#include <bits/stdc++.h>
using namespace std;

// Wrong: redo applies the action again but does not push it back on the undo stack.
// A later undo then cannot take the redone ball away, and undoes an older one instead.
int main() {
    int q;
    cin >> q;
    int score = 0, wk = 0;
    vector<int> undoSt, redoSt;
    auto apply = [&](int a, int sign) {
        if (a == 7) wk += sign;
        else score += sign * a;
    };
    while (q--) {
        string cmd;
        cin >> cmd;
        if (cmd == "run" || cmd == "out") {
            int a = 7;
            if (cmd == "run") cin >> a;
            apply(a, 1);
            undoSt.push_back(a);
            redoSt.clear();
        } else if (cmd == "undo") {
            if (!undoSt.empty()) {
                int a = undoSt.back();
                undoSt.pop_back();
                apply(a, -1);
                redoSt.push_back(a);
            }
        } else {
            if (!redoSt.empty()) {
                int a = redoSt.back();
                redoSt.pop_back();
                apply(a, 1);
            }
        }
        cout << score << '/' << wk << '\n';
    }
    return 0;
}
