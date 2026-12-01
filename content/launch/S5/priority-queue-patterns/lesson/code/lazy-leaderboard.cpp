#include <bits/stdc++.h>
using namespace std;

// Lazy deletion: scores change, and after each change we want the leader
// (highest score; on a tie, the smaller player id).
// Heap way: push every new (score, -id); old entries stay inside. When an old
// entry reaches the top, we see it is stale and pop it then.
// pair<int,int> compares score first, then -id: a bigger -id is a smaller id.
int main() {
    int players = 5;
    vector<pair<int, int>> upd = {{0, 40}, {1, 55}, {2, 55}, {1, 30}, {3, 70}, {3, 20}, {2, 10}, {4, 54}, {0, 60}};
    vector<int> cur(players, 0);
    priority_queue<pair<int, int>> pq;   // max-heap of (score, -id)
    multiset<pair<int, int>> ms;         // the other way: erase the old entry for real
    for (int p = 0; p < players; p++) { pq.push({0, -p}); ms.insert({0, -p}); }
    int stale = 0;
    for (auto [p, s] : upd) {
        ms.erase(ms.find({cur[p], -p}));  // erase one copy, not every equal one
        cur[p] = s;
        ms.insert({s, -p});
        pq.push({s, -p});
        while (cur[-pq.top().second] != pq.top().first) { pq.pop(); stale++; }  // skip stale tops
        auto [hs, hid] = pq.top();
        auto [ms_s, ms_id] = *ms.rbegin();
        cout << "player " << p << " -> " << s << ": leader " << -hid << " with " << hs
             << " (multiset says " << -ms_id << " with " << ms_s << ")\n";
    }
    cout << "stale entries popped: " << stale << ", still in the heap: " << pq.size() << "\n";
}
