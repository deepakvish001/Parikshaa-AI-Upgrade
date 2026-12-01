#include <bits/stdc++.h>
using namespace std;

// The rack: an array a of size cap, and sz = how many plates are on it.
// The top plate is a[sz - 1].
int a[100000];
int sz = 0, cap = 0;

bool pushPlate(int x) {
    if (sz == cap) return false;  // viz: full
    a[sz] = x;
    sz++;  // viz: push
    return true;
}

int popPlate() {
    if (sz == 0) return -1;  // viz: empty
    sz--;
    int x = a[sz];  // viz: pop
    return x;
}

int topPlate() {
    if (sz == 0) return -1;
    return a[sz - 1];  // viz: peek
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> cap >> q;
    string out;
    while (q--) {
        string cmd;
        cin >> cmd;
        if (cmd == "put") {
            int x;
            cin >> x;
            out += pushPlate(x) ? "OK" : "FULL";
        } else {
            int got = (cmd == "take") ? popPlate() : topPlate();
            out += (got == -1) ? string("EMPTY") : to_string(got);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
