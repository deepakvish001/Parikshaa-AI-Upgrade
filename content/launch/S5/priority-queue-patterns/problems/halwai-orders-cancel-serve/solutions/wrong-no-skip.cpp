#include <bits/stdc++.h>
using namespace std;

// Wrong: marks cancelled orders, but on "s" it serves the heap's top at once without checking
// whether that order was cancelled. A cancelled order can be served.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    priority_queue<pair<long long, int>> heap;
    vector<char> state(1, 0);
    int active = 0;
    string out;
    for (int t = 0; t < q; t++) {
        char op;
        cin >> op;
        if (op == 'a') {
            long long x;
            cin >> x;
            int oid = state.size();
            state.push_back(0);
            heap.push({x, -oid});
            active++;
        } else if (op == 'c') {
            int oid;
            cin >> oid;
            if (state[oid] == 0) {
                state[oid] = 2;
                active--;
            }
        } else if (op == 's') {
            if (heap.empty()) {
                out += "EMPTY\n";
            } else {
                int oid = -heap.top().second;
                heap.pop();
                if (state[oid] == 0) active--;
                state[oid] = 1;
                out += to_string(oid) + "\n";
            }
        } else {
            out += to_string(active) + "\n";
        }
    }
    cout << out;
    return 0;
}
