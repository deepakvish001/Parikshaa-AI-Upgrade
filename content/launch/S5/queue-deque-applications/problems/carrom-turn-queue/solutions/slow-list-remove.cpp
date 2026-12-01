#include <bits/stdc++.h>
using namespace std;

// Slow idea: a std::list in turn order; a leave calls list::remove, which walks the whole list.
// Correct, but O(n) per leave: about 1.2 * 10^9 node visits when 45000 players meet 27500 leaves.
list<int> line;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string op;
        cin >> op;
        if (op == "J" || op == "L") {
            int x;
            cin >> x;
            if (op == "J") line.push_back(x);
            else line.remove(x);
        } else if (op == "T") {
            if (line.empty()) out += "EMPTY\n";
            else {
                int x = line.front();
                line.pop_front();
                line.push_back(x);
                out += to_string(x) + "\n";
            }
        } else {
            out += (line.empty() ? string("EMPTY") : to_string(line.front())) + "\n";
        }
    }
    cout << out;
    return 0;
}
