#include <bits/stdc++.h>
using namespace std;

// The dry run program: 6 homework tasks, already in deadline order.
// Take each task; if the clock passes its deadline, undo the longest task taken.
// After every task, print the clock and the heap of hours, the largest first.
string show(priority_queue<pair<int, int>> h) {  // a copy
    string s = "[";
    while (!h.empty()) { s += (s.size() > 1 ? " " : "") + to_string(h.top().first); h.pop(); }
    return s + "]";
}

int main() {
    vector<array<int, 2>> task = {{4, 4}, {6, 2}, {6, 3}, {8, 3}, {9, 1}, {9, 2}};  // {deadline, hours}
    priority_queue<pair<int, int>> taken;  // (hours, task number): the longest on top
    long long clock = 0;
    for (int i = 0; i < (int)task.size(); i++) {
        auto [d, t] = task[i];
        taken.push({t, i + 1});
        clock += t;
        cout << "H" << i + 1 << " (" << t << " h, by hour " << d << "): clock " << clock;
        if (clock > d) {
            auto [lt, id] = taken.top();
            taken.pop();
            clock -= lt;
            cout << " > " << d << ", undo H" << id << ", clock " << clock;
        }
        cout << "; heap " << show(taken) << "\n";
    }
    cout << "done: " << taken.size() << " tasks, last one ends at hour " << clock << "\n";
}
