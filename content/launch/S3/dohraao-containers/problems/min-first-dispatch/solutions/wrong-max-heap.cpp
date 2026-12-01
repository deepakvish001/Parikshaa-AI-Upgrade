#include <bits/stdc++.h>
using namespace std;

// Bug: priority_queue<pair<int, int>> without greater<> is a MAX-heap, so send dispatches the
// LATEST deadline (and the larger id on a tie). With deadlines 50, 20, 20 the 1st send prints
// the parcel with 50 instead of the parcel with 20.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    priority_queue<pair<int, int>> heap;
    vector<char> waiting(1000001, 0);
    string out, op;
    for (int k = 0; k < q; k++) {
        cin >> op;
        if (op == "add") {
            int id, t;
            cin >> id >> t;
            heap.push({t, id});
            waiting[id] = 1;
        } else if (op == "cancel") {
            int id;
            cin >> id;
            waiting[id] = 0;
        } else {
            while (!heap.empty() && !waiting[heap.top().second]) heap.pop();
            if (!heap.empty()) {
                int id = heap.top().second;
                heap.pop();
                waiting[id] = 0;
                out += to_string(id) + '\n';
            } else {
                out += "IDLE\n";
            }
        }
    }
    cout << out;
    return 0;
}
