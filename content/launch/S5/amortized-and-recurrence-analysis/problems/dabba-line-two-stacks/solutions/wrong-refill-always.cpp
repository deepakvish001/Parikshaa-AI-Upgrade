#include <bits/stdc++.h>
using namespace std;

vector<int> inp, out;
long long moves = 0;

// Bug: moves crate A onto crate B before every delivery, even when B still has dabbas.
// Newer dabbas then sit on top of older ones, and the wrong dabba is delivered.
int popDabba() {
    while (!inp.empty()) {
        out.push_back(inp.back());
        inp.pop_back();
        moves++;
    }
    if (out.empty()) return -1;
    int x = out.back();
    out.pop_back();
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        string op;
        cin >> op;
        if (op == "+") {
            int x;
            cin >> x;
            inp.push_back(x);
        } else {
            int x = popDabba();
            if (x == -1) cout << "EMPTY\n";
            else cout << x << '\n';
        }
    }
    cout << moves << '\n';
    return 0;
}
