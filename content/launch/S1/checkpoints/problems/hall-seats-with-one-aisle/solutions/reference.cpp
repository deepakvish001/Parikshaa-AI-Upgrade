#include <bits/stdc++.h>
using namespace std;

int main() {
    int r, c, k;
    cin >> r >> c >> k;
    for (int row = 0; row < r; row++) {
        for (int place = 1; place <= c; place++) {
            cout << (place == k ? '.' : '#');  // viz: seat
        }
        cout << '\n';
    }
    return 0;
}
