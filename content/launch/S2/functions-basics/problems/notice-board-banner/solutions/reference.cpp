#include <bits/stdc++.h>
using namespace std;

// One row of w '#' characters.
void printFullRow(int w) {
    for (int i = 0; i < w; i++) cout << '#';
    cout << '\n';
}

// A wall '#', then w - 2 dots, then a wall '#'. A box 1 wide has only one '#'.
void printHollowRow(int w) {
    if (w == 1) {
        cout << "#\n";
        return;
    }
    cout << '#';
    for (int i = 0; i < w - 2; i++) cout << '.';
    cout << "#\n";
}

void printBox(int w, int h) {
    printFullRow(w);  // viz: top
    for (int row = 2; row < h; row++) {
        printHollowRow(w);  // viz: middle
    }
    if (h >= 2) {
        printFullRow(w);  // viz: bottom
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int w, h;
        cin >> w >> h;
        printBox(w, h);
    }
    return 0;
}
