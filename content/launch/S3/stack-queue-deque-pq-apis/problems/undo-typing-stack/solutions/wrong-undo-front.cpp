#include <bits/stdc++.h>
using namespace std;

// Bug: the letters are kept in a deque, and undo takes from the FRONT (pop_front), as a queue
// would. Undo must remove the newest letter, at the back. In the first sample "car" + undo +
// "t" should be "cat", but this prints "art".
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    deque<char> text;
    string out, cmd;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "type") {
            char c;
            cin >> c;
            text.push_back(c);
        } else if (cmd == "undo") {
            if (!text.empty()) text.pop_front();
        } else if (text.empty()) {
            out += "EMPTY\n";
        } else {
            out += string(text.begin(), text.end()) + '\n';
        }
    }
    cout << out;
    return 0;
}
