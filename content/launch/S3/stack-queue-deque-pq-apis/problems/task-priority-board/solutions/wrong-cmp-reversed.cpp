#include <bits/stdc++.h>
using namespace std;

struct Task {
    int p, time;
    string name;
};

// Bug: the comparator is written as "a goes first" (higher priority, earlier time, smaller
// name). But priority_queue puts the element that compares LARGEST on top, so this serves the
// LOWEST priority first, the latest time first and the largest name first.
struct GoesFirst {
    bool operator()(const Task& a, const Task& b) const {
        if (a.p != b.p) return a.p > b.p;
        if (a.time != b.time) return a.time < b.time;
        return a.name < b.name;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    priority_queue<Task, vector<Task>, GoesFirst> board;
    string op, out;
    for (int k = 0; k < q; k++) {
        cin >> op;
        if (op == "add") {
            Task t;
            cin >> t.name >> t.p >> t.time;
            board.push(t);
        } else if (!board.empty()) {
            out += board.top().name + '\n';
            board.pop();
        } else {
            out += "IDLE\n";
        }
    }
    cout << out;
    return 0;
}
