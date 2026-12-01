#include <bits/stdc++.h>
using namespace std;

// Print one row of w '#' characters.
void printFullRow(int w) {
    // TODO: your code here
}

// Print '#', then w - 2 dots, then '#'. If w is 1, print only one '#'.
void printHollowRow(int w) {
    // TODO: your code here
}

// Print the whole box: a full row on top, hollow rows in the middle,
// and a full row at the bottom (only if h is 2 or more).
void printBox(int w, int h) {
    // TODO: your code here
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
