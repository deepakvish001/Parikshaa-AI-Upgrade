#include <bits/stdc++.h>
using namespace std;

// Bug: the right container, but every turn really reverses it. reverse() touches every parcel,
// so a long line with many turns costs O(q * size).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    deque<int> line(n);
    for (int& v : line) cin >> v;
    string out, cmd;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "in" || cmd == "urgent") {
            int x;
            cin >> x;
            if (cmd == "in") line.push_back(x);
            else line.push_front(x);
        } else if (cmd == "turn") {
            reverse(line.begin(), line.end());
        } else if (line.empty()) {
            out += "EMPTY\n";
        } else if (cmd == "ship") {
            out += to_string(line.front()) + '\n';
            line.pop_front();
        } else {
            out += to_string(line.back()) + '\n';
            line.pop_back();
        }
    }
    if (line.empty()) {
        out += "EMPTY\n";
    } else {
        for (size_t k = 0; k < line.size(); k++) {
            if (k) out += ' ';
            out += to_string(line[k]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
