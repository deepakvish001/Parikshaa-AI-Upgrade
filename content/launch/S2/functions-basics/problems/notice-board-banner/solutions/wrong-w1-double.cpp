#include <bits/stdc++.h>
using namespace std;

void printFullRow(int w) {
    for (int i = 0; i < w; i++) cout << '#';
    cout << '\n';
}

// Wrong: always prints two walls, so a hollow row of a box 1 wide is "##" instead of "#".
void printHollowRow(int w) {
    cout << '#';
    for (int i = 0; i < w - 2; i++) cout << '.';
    cout << "#\n";
}

void printBox(int w, int h) {
    printFullRow(w);
    for (int row = 2; row < h; row++) printHollowRow(w);
    if (h >= 2) printFullRow(w);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int w, h;
        cin >> w >> h;
        printBox(w, h);
    }
    return 0;
}
