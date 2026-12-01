#include <bits/stdc++.h>
using namespace std;

// Wrong: the full check is sz > cap instead of sz == cap, so the rack takes
// one plate too many (cap + 1 plates) before it says FULL.
int a[100005];
int sz = 0, cap = 0;

bool pushPlate(int x) {
    if (sz > cap) return false;
    a[sz] = x;
    sz++;
    return true;
}

int popPlate() {
    if (sz == 0) return -1;
    sz--;
    return a[sz];
}

int topPlate() {
    if (sz == 0) return -1;
    return a[sz - 1];
}

int main() {
    int q;
    cin >> cap >> q;
    while (q--) {
        string cmd;
        cin >> cmd;
        if (cmd == "put") {
            int x;
            cin >> x;
            cout << (pushPlate(x) ? "OK" : "FULL") << '\n';
        } else {
            int got = (cmd == "take") ? popPlate() : topPlate();
            if (got == -1) cout << "EMPTY\n";
            else cout << got << '\n';
        }
    }
    return 0;
}
