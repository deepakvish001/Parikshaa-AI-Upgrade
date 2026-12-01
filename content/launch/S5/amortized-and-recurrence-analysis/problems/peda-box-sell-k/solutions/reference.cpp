#include <bits/stdc++.h>
using namespace std;

// The pile of peda boxes is a stack: the top is the box added last.
vector<int> pile;
long long cost = 0;

// Put box w on top. Handling one box costs 1.
void addBox(int w) {
    pile.push_back(w);
    cost += 1;  // viz: add
}

// Sell up to k boxes from the top. Only boxes that are really there are handled,
// so the work is min(k, size), never k.
long long sellBoxes(long long k) {
    long long m = min(k, (long long)pile.size());
    for (long long i = 0; i < m; i++) pile.pop_back();
    cost += m;  // viz: sell
    return m;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        string op;
        long long v;
        cin >> op >> v;
        if (op == "add") addBox((int)v);
        else sellBoxes(v);
    }
    cout << cost << '\n';
    if (pile.empty()) cout << "EMPTY\n";
    else cout << pile.back() << '\n';
    return 0;
}
