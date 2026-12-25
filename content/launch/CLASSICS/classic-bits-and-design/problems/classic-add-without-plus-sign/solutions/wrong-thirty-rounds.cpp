#include <bits/stdc++.h>
using namespace std;

// Return a + b without using + or - .
int addFares(int a, int b) {
    unsigned x = a, y = b;
    for (int round = 0; round < 30; round++) {
        unsigned carry = (x & y) << 1;
        x ^= y;
        y = carry;  // viz: carry
    }
    return (int)x;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int a, b;
        cin >> a >> b;
        cout << addFares(a, b) << '\n';
    }
    return 0;
}
