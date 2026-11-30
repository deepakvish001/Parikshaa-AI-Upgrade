#include <bits/stdc++.h>
using namespace std;

// One block of 8 berths, box 0 to box 7. PARTNER[p] is the box that faces box p.
const string TYPES[8] = {"LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"};
const int PARTNER[8] = {3, 4, 5, 0, 1, 2, 7, 6};

string berthType(int b) {
    int pos = (b - 1) % 8;  // viz: pos
    return TYPES[pos];
}

int facingBerth(int b) {
    int pos = (b - 1) % 8;
    int start = b - pos;                // viz: start
    int facing = start + PARTNER[pos];  // viz: facing
    return facing;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> berths(q);
    for (int i = 0; i < q; i++) cin >> berths[i];
    string out;
    for (int i = 0; i < q; i++) {
        out += berthType(berths[i]) + " " + to_string(facingBerth(berths[i])) + "\n";
    }
    cout << out;
    return 0;
}
