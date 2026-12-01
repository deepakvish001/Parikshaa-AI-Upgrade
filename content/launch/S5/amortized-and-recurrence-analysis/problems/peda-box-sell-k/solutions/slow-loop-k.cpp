#include <bits/stdc++.h>
using namespace std;

// Slow idea: loop k times and sell a box if there is one. Correct, but when k is 10^9 and the
// pile holds a few boxes, almost all of the 10^9 rounds do nothing.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> pile;
    long long cost = 0;
    for (int i = 0; i < q; i++) {
        string op;
        long long v;
        cin >> op >> v;
        if (op == "add") {
            pile.push_back((int)v);
            cost++;
        } else {
            for (long long j = 0; j < v; j++) {
                if (!pile.empty()) {
                    pile.pop_back();
                    cost++;
                }
            }
        }
    }
    cout << cost << '\n';
    if (pile.empty()) cout << "EMPTY\n";
    else cout << pile.back() << '\n';
    return 0;
}
