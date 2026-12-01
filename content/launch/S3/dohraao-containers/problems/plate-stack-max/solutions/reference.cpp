#include <bits/stdc++.h>
using namespace std;

// A stack of pairs (weight, heaviest from the bottom up to this plate). The heaviest on the
// whole stack is top().second, and pop() removes the pair, so the older maximum is back on
// top with no work. Every command is O(1). pop() returns void and top() on an empty stack is
// undefined, so both are guarded by empty().
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    stack<pair<int, int>> plates;
    string out;
    for (int i = 0; i < q; i++) {
        char cmd;
        cin >> cmd;
        if (cmd == '+') {
            int w;
            cin >> w;
            int best = plates.empty() ? w : max(w, plates.top().second);
            plates.push({w, best});                                            // viz: push
        } else if (!plates.empty()) {
            plates.pop();                                                      // viz: pop
        }
        if (!plates.empty()) {
            out += to_string(plates.top().second) + '\n';                      // viz: show
        } else {
            out += "EMPTY\n";                                                  // viz: empty
        }
    }
    cout << out;
    return 0;
}
