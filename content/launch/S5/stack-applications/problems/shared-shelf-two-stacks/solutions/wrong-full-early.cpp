#include <bits/stdc++.h>
using namespace std;

// Wrong: thinks the two stacks must keep one empty slot between them, so it says FULL
// when sa + sb == cap - 1. The last free slot is never used.
int a[100000];
int cap = 0, sa = 0, sb = 0;

int main() {
    int q;
    cin >> cap >> q;
    while (q--) {
        string cmd, who;
        cin >> cmd >> who;
        int side = (who == "A") ? 0 : 1;
        if (cmd == "put") {
            int x;
            cin >> x;
            if (sa + sb >= cap - 1) { cout << "FULL\n"; continue; }
            if (side == 0) a[sa++] = x;
            else a[cap - 1 - sb++] = x;
            cout << "OK\n";
        } else {
            if ((side == 0 ? sa : sb) == 0) { cout << "EMPTY\n"; continue; }
            if (side == 0) cout << a[--sa] << '\n';
            else { sb--; cout << a[cap - 1 - sb] << '\n'; }
        }
    }
    return 0;
}
