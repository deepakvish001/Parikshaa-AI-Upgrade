#include <bits/stdc++.h>
using namespace std;

// std::queue<string> is first in, first out: push adds at the back, front reads the oldest
// name, pop removes it. pop() returns void, so read front() first, and only when the queue is
// not empty: front() on an empty queue is undefined behaviour.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    queue<string> line;
    string out, cmd, name;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "join") {
            cin >> name;
            line.push(name);                                                   // viz: join
        } else if (cmd == "serve") {
            if (line.empty()) {
                out += "NOBODY\n";                                             // viz: nobody
            } else {
                out += line.front() + '\n';                                    // viz: serve
                line.pop();
            }
        } else {
            out += to_string(line.size()) + '\n';                              // viz: size
        }
    }
    cout << out;
    return 0;
}
