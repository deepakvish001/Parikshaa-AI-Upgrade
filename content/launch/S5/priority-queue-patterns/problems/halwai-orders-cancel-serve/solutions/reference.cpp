#include <bits/stdc++.h>
using namespace std;

// (amount, -id): the default max-heap puts the largest amount on top, and on a tie the
// smaller id (because -id is then larger).
priority_queue<pair<long long, int>> heap;
vector<char> state(1, 0);  // 0 active, 1 served, 2 cancelled; index 0 is unused
int active = 0;

void addOrder(long long x) {
    int oid = state.size();
    state.push_back(0);
    heap.push({x, -oid});  // viz: add
    active++;
}

void cancelOrder(int oid) {
    if (state[oid] == 0) {
        // Lazy deletion: only mark it. Its heap entry stays and is thrown away later.
        state[oid] = 2;
        active--;  // viz: cancel
    }
}

// Returns the id of the served order, or -1 if no order is active.
int serveNext() {
    // Throw away dead entries at the top until the top is a live order.
    while (!heap.empty() && state[-heap.top().second] != 0) {
        heap.pop();  // viz: skip
    }
    if (heap.empty()) return -1;
    int oid = -heap.top().second;
    heap.pop();
    state[oid] = 1;
    active--;  // viz: serve
    return oid;
}

int activeCount() { return active; }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int t = 0; t < q; t++) {
        char op;
        cin >> op;
        if (op == 'a') {
            long long x;
            cin >> x;
            addOrder(x);
        } else if (op == 'c') {
            int oid;
            cin >> oid;
            cancelOrder(oid);
        } else if (op == 's') {
            int oid = serveNext();
            out += oid < 0 ? string("EMPTY") : to_string(oid);
            out += '\n';
        } else {
            out += to_string(activeCount());
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
