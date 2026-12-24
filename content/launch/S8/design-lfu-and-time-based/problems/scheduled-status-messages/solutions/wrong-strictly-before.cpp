#include <bits/stdc++.h>
using namespace std;

class StatusPlan {
    unordered_map<int, map<int, int>> plan;

public:
    int schedule(int person, int time, int status) {
        auto& m = plan[person];
        int replaced = m.count(time) ? 1 : 0;
        m[time] = status;  // viz: add
        return replaced;
    }
    int cancel(int person, int time) {
        int had = (int)plan[person].erase(time);
        return had;  // viz: del
    }
    int statusAt(int person, int time) {
        auto& m = plan[person];
        auto it = m.lower_bound(time);
        int found = it == m.begin() ? 0 : prev(it)->second;
        return found;  // viz: ask
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    StatusPlan plan;
    while (q--) {
        char op;
        int person, time;
        cin >> op >> person >> time;
        if (op == 'S') {
            int status;
            cin >> status;
            cout << plan.schedule(person, time, status) << '\n';
        } else {
            cout << (op == 'C' ? plan.cancel(person, time) : plan.statusAt(person, time)) << '\n';
        }
    }
    return 0;
}
