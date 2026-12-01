#include <bits/stdc++.h>
using namespace std;

// One shelf: an array a of cap slots shared by two stacks.
// Aman's books (side 0) fill a[0], a[1], ... from the left; his top book is a[sa - 1].
// Bilal's books (side 1) fill a[cap-1], a[cap-2], ... from the right; his top book is a[cap - sb].
int a[100000];
int cap = 0, sa = 0, sb = 0;

bool putBook(int side, int x) {
    if (sa + sb == cap) return false;  // viz: full
    if (side == 0) {
        a[sa] = x;
        sa++;  // viz: puta
    } else {
        a[cap - 1 - sb] = x;
        sb++;  // viz: putb
    }
    return true;
}

int takeBook(int side) {
    if ((side == 0 ? sa : sb) == 0) return -1;  // viz: empty
    int x;
    if (side == 0) {
        sa--;
        x = a[sa];  // viz: takea
    } else {
        sb--;
        x = a[cap - 1 - sb];  // viz: takeb
    }
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> cap >> q;
    string out;
    while (q--) {
        string cmd, who;
        cin >> cmd >> who;
        int side = (who == "A") ? 0 : 1;
        if (cmd == "put") {
            int x;
            cin >> x;
            out += putBook(side, x) ? "OK" : "FULL";
        } else {
            int x = takeBook(side);
            out += (x == -1) ? string("EMPTY") : to_string(x);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
