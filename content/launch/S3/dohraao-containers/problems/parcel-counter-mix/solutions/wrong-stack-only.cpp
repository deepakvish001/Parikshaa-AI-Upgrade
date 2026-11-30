#include <bits/stdc++.h>
using namespace std;

// Bug: a stack works at 1 end only. Every add goes on top, and both ship and return take the
// top, which is the parcel added last. A turn is ignored, because a stack has no other end.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    stack<int> line;
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        line.push(v);
    }
    string out, cmd;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "in" || cmd == "urgent") {
            int x;
            cin >> x;
            line.push(x);
        } else if (cmd == "turn") {
            continue;
        } else if (line.empty()) {
            out += "EMPTY\n";
        } else {
            out += to_string(line.top()) + '\n';
            line.pop();
        }
    }
    vector<int> rest;
    while (!line.empty()) {
        rest.push_back(line.top());
        line.pop();
    }
    reverse(rest.begin(), rest.end());
    if (rest.empty()) {
        out += "EMPTY\n";
    } else {
        for (size_t k = 0; k < rest.size(); k++) {
            if (k) out += ' ';
            out += to_string(rest[k]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
