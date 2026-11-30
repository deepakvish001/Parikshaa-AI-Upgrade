#include <bits/stdc++.h>
using namespace std;

// priority_queue is a MAX-heap by default; greater<> turns it into a min-heap. The pair (t, id)
// compares t first, then id, which is the van's order. A heap cannot delete from the middle,
// so cancel only clears waiting[id]; send pops stale entries off the top first (lazy deletion).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    vector<char> waiting(1000001, 0);
    string out, op;
    for (int k = 0; k < q; k++) {
        cin >> op;
        if (op == "add") {
            int id, t;
            cin >> id >> t;
            heap.push({t, id});
            waiting[id] = 1;                                                   // viz: add
        } else if (op == "cancel") {
            int id;
            cin >> id;
            waiting[id] = 0;                                                   // viz: cancel
        } else {
            while (!heap.empty() && !waiting[heap.top().second]) {
                heap.pop();                                                    // viz: skip
            }
            if (!heap.empty()) {
                int id = heap.top().second;
                heap.pop();
                waiting[id] = 0;
                out += to_string(id) + '\n';                                   // viz: send
            } else {
                out += "IDLE\n";                                               // viz: idle
            }
        }
    }
    cout << out;
    return 0;
}
