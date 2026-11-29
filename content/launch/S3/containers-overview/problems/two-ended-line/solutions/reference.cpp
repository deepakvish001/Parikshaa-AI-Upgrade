#include <bits/stdc++.h>
using namespace std;

// A deque<int> is fast at BOTH ends: push_front, push_back, pop_front and pop_back are all O(1).
// It stores items in fixed-size blocks, so adding at the front never shifts the others.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    deque<int> line;
    string out;
    for (int i = 0; i < q; i++) {
        string op;
        cin >> op;
        if (op == "pf") {
            int x;
            cin >> x;
            line.push_front(x);                                          // viz: pf
        } else if (op == "pb") {
            int x;
            cin >> x;
            line.push_back(x);                                           // viz: pb
        } else if (op == "of") {
            string v = line.empty() ? "EMPTY" : to_string(line.front());
            if (!line.empty()) line.pop_front();
            out += v + '\n';                                             // viz: of
        } else {
            string v = line.empty() ? "EMPTY" : to_string(line.back());
            if (!line.empty()) line.pop_back();
            out += v + '\n';                                             // viz: ob
        }
    }
    cout << out;
    return 0;
}
