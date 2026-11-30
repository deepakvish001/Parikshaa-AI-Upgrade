#include <bits/stdc++.h>
using namespace std;

// The text is a stack of letters: type pushes on the top, undo pops the top. std::stack<char>
// could do push/top/pop, but it hides every letter below the top, and print must show them all.
// std::string has the same stack calls (push_back, back, pop_back) and can be printed whole.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string text, out, cmd;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "type") {
            char c;
            cin >> c;
            text.push_back(c);                                                 // viz: type
        } else if (cmd == "undo") {
            // pop_back on an empty string is undefined behaviour: check first.
            if (!text.empty()) {
                text.pop_back();                                               // viz: undo
            } else {
                continue;                                                      // viz: skip
            }
        } else {
            out += (text.empty() ? string("EMPTY") : text) + '\n';             // viz: print
        }
    }
    cout << out;
    return 0;
}
