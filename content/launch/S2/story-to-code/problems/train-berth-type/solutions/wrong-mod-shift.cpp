#include <bits/stdc++.h>
using namespace std;

// Wrong: uses b % 8 as the box inside the block, but berths start at 1, so every type
// is shifted by one (berth 1 is read as box 1, MB) and berth 8 is read as box 0 of the next block.
const string TYPES[8] = {"LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"};
const int PARTNER[8] = {3, 4, 5, 0, 1, 2, 7, 6};

int main() {
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        int b;
        cin >> b;
        int pos = b % 8;
        int start = b - pos;
        cout << TYPES[pos] << ' ' << start + PARTNER[pos] << '\n';
    }
    return 0;
}
