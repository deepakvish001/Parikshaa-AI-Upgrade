#include <bits/stdc++.h>
using namespace std;

// The line of dabbas is a queue made of two crates (stacks).
// inp: crate A, where new dabbas go on top. out: crate B, its top is the oldest dabba.
vector<int> inp, out;
long long moves = 0;

void pushDabba(int x) {
    // A new dabba always goes on top of crate A.
    inp.push_back(x);  // viz: push
}

// Return the number of the oldest dabba and remove it, or -1 if there is no dabba.
int popDabba() {
    if (out.empty()) {
        // Crate B is empty: move every dabba of crate A, top first. Now the oldest is on top of B.
        while (!inp.empty()) {
            int x = inp.back();
            inp.pop_back();
            out.push_back(x);
            moves++;  // viz: move
        }
    }
    if (out.empty()) return -1;  // viz: empty
    int x = out.back();
    out.pop_back();
    return x;  // viz: pop
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string res;
    for (int i = 0; i < q; i++) {
        string op;
        cin >> op;
        if (op == "+") {
            int x;
            cin >> x;
            pushDabba(x);
        } else {
            int x = popDabba();
            res += (x == -1 ? string("EMPTY") : to_string(x));
            res += '\n';
        }
    }
    res += to_string(moves);
    res += '\n';
    cout << res;
    return 0;
}
