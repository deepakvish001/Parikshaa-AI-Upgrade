#include <bits/stdc++.h>
using namespace std;

struct Trip {
    int p, q, h;
};

// Return the number of moves and fill plan, or -1 if the counts e cannot be reached from c.
long long carryPlanks(const vector<int>& c, const vector<int>& e, vector<Trip>& plan) {
    vector<int> have, want;
    for (int i = 0; i < (int)c.size(); i++) {
        have.insert(have.end(), c[i], i + 1);
        want.insert(want.end(), e[i], i + 1);
    }
    if (have.size() != want.size()) return -1;
    long long running = 0;
    for (size_t i = 0; i < have.size(); i++) {
        running += want[i] - have[i];  // viz: sum
        if (running < 0) return -1;
    }
    if (running) return -1;
    vector<pair<int, int>> waiting;
    size_t head = 0;
    long long moves = 0;
    for (size_t i = 0; i < have.size(); i++) {
        int pos = have[i], goal = want[i];
        if (goal > pos) waiting.push_back({pos, goal - pos});
        int need = pos - goal;
        while (need > 0) {
            auto& first = waiting[head];
            int h = min(need, first.second);
            plan.push_back({first.first, pos, h});  // viz: pair
            moves += h;
            pos -= h;
            need -= h;
            first.first += h;
            first.second -= h;
            if (first.second == 0) head++;
        }
    }
    return moves;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int cases;
    cin >> cases;
    while (cases--) {
        int n;
        cin >> n;
        vector<int> c(n), e(n);
        for (int& v : c) cin >> v;
        for (int& v : e) cin >> v;
        vector<Trip> plan;
        long long moves = carryPlanks(c, e, plan);
        if (moves < 0) {
            cout << -1 << '\n';
            continue;
        }
        cout << moves << ' ' << plan.size() << '\n';
        for (const Trip& s : plan) cout << s.p << ' ' << s.q << ' ' << s.h << '\n';
    }
    return 0;
}
