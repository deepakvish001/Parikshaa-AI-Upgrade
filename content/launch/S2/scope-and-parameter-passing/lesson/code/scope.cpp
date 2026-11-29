#include <bits/stdc++.h>
using namespace std;

int calls = 0;   // global: every function can see it

int addTen(int x) {
    calls++;           // changes the global
    int result = x + 10;   // local: lives only inside this call
    return result;
}

int main() {
    int x = 5;   // main's own x, a different box from addTen's x
    cout << addTen(x) << ' ' << addTen(1) << '\n';
    cout << "x is still " << x << ", calls = " << calls << '\n';
    for (int i = 0; i < 2; i++) {
        int inside = i * 100;   // exists only in this loop body
        cout << inside << '\n';
    }
    return 0;
}
