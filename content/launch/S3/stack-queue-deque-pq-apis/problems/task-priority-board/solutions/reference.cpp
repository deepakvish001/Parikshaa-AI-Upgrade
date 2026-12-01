#include <bits/stdc++.h>
using namespace std;

struct Task {
    int p, time;
    string name;
};

// priority_queue keeps the "largest" element on top, where cmp(a, b) == true means "a is
// smaller than b". So cmp must return true when a should be served AFTER b: lower priority,
// or the same priority and a later time, or the same priority and time and a larger name.
struct ServeLater {
    bool operator()(const Task& a, const Task& b) const {
        if (a.p != b.p) return a.p < b.p;
        if (a.time != b.time) return a.time > b.time;
        return a.name > b.name;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    priority_queue<Task, vector<Task>, ServeLater> board;
    string op, out;
    for (int k = 0; k < q; k++) {
        cin >> op;
        if (op == "add") {
            Task t;
            cin >> t.name >> t.p >> t.time;
            board.push(t);                                                     // viz: add
        } else if (!board.empty()) {
            out += board.top().name + '\n';                                    // viz: serve
            board.pop();
        } else {
            out += "IDLE\n";                                                   // viz: idle
        }
    }
    cout << out;
    return 0;
}
