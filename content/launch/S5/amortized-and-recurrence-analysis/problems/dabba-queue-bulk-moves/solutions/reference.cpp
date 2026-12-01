#include <bits/stdc++.h>
using namespace std;

// Crate A holds a dabbas (newest on top), crate B holds b dabbas (oldest on top).
// Dabbas are numbered 1, 2, 3, ... in arrival order, so the oldest one waiting is gone + 1.
// All counts can pass 2^31 (up to 5 * 10^13), so they are long long.
long long a = 0, b = 0, gone = 0, moves = 0;

// Crate B is empty: every dabba of crate A is carried over, one move each.
void carryAll() {
    moves += a;
    b += a;
    a = 0;  // viz: move
}

void addDabbas(long long k) {
    a += k;  // viz: add
}

// k oldest dabbas leave, one by one.
void removeDabbas(long long k) {
    gone += k;
    if (b < k) {
        k -= b;  // the b dabbas in crate B leave without any move
        b = 0;
        carryAll();  // the next one finds B empty: carry everything, once
    }
    b -= k;  // viz: take
}

// Return the number of the oldest dabba (carrying first if B is empty), or -1 if there is none.
long long peekOldest() {
    if (a + b == 0) return -1;
    if (b == 0) carryAll();
    long long oldest = gone + 1;  // viz: ask
    return oldest;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    long long best = 0;
    for (int i = 0; i < q; i++) {
        string op;
        cin >> op;
        long long before = moves;
        if (op == "+") {
            long long k;
            cin >> k;
            addDabbas(k);
        } else if (op == "-") {
            long long k;
            cin >> k;
            removeDabbas(k);
        } else {
            long long x = peekOldest();
            out += (x == -1 ? string("EMPTY") : to_string(x));
            out += '\n';
        }
        best = max(best, moves - before);
    }
    out += to_string(moves) + " " + to_string(best) + "\n";
    cout << out;
    return 0;
}
