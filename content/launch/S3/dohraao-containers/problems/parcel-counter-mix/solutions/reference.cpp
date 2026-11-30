#include <bits/stdc++.h>
using namespace std;

// std::deque adds and removes at both ends in O(1). flip == 0: front() is the front of the line.
// flip == 1: the line was turned, so back() is the front. A turn only changes flip: O(1).
// pop_front / pop_back return void, so read the parcel first, and only when the line is not empty.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    deque<int> line(n);
    for (int& v : line) cin >> v;
    int flip = 0;                                                              // viz: start
    string out, cmd;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "in" || cmd == "urgent") {
            int x;
            cin >> x;
            if ((cmd == "in") == (flip == 0)) {
                line.push_back(x);                                             // viz: right
            } else {
                line.push_front(x);                                            // viz: left
            }
        } else if (cmd == "turn") {
            flip = 1 - flip;                                                   // viz: turn
        } else if (line.empty()) {
            out += "EMPTY\n";                                                  // viz: empty
        } else if ((cmd == "ship") == (flip == 0)) {
            out += to_string(line.front()) + '\n';                             // viz: take-left
            line.pop_front();
        } else {
            out += to_string(line.back()) + '\n';                              // viz: take-right
            line.pop_back();
        }
    }
    if (line.empty()) {
        out += "EMPTY\n";
    } else {
        size_t m = line.size();
        for (size_t k = 0; k < m; k++) {
            if (k) out += ' ';
            out += to_string(flip == 0 ? line[k] : line[m - 1 - k]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
