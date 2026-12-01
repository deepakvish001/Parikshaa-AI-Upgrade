#include <bits/stdc++.h>
using namespace std;

// Bug: a stack for the order plus a multiset<int> for the maximum is a fine plan, but the pop
// calls ms.erase(value). On a multiset, erase(value) removes EVERY copy of that weight, so
// after 1 of 2 equal plates is taken off, the other one is gone from the multiset too. The
// fix is ms.erase(ms.find(value)), which removes 1 copy.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    stack<int> plates;
    multiset<int> ms;
    string out;
    for (int i = 0; i < q; i++) {
        char cmd;
        cin >> cmd;
        if (cmd == '+') {
            int w;
            cin >> w;
            plates.push(w);
            ms.insert(w);
        } else if (!plates.empty()) {
            ms.erase(plates.top());
            plates.pop();
        }
        if (plates.empty()) out += "EMPTY\n";
        else if (ms.empty()) out += "0\n";
        else out += to_string(*ms.rbegin()) + '\n';
    }
    cout << out;
    return 0;
}
