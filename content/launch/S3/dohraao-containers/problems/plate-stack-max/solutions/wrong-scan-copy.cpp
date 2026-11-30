#include <bits/stdc++.h>
using namespace std;

// Bug (speed): std::stack cannot be looked through, so after every command this copies the
// whole stack and pops the copy to find the heaviest plate. That is O(n) per command, about
// 5 * 10^9 steps when 10^5 plates are pushed.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    stack<int> plates;
    string out;
    for (int i = 0; i < q; i++) {
        char cmd;
        cin >> cmd;
        if (cmd == '+') {
            int w;
            cin >> w;
            plates.push(w);
        } else if (!plates.empty()) {
            plates.pop();
        }
        if (plates.empty()) {
            out += "EMPTY\n";
            continue;
        }
        stack<int> copy = plates;
        int best = 0;
        while (!copy.empty()) {
            best = max(best, copy.top());
            copy.pop();
        }
        out += to_string(best) + '\n';
    }
    cout << out;
    return 0;
}
