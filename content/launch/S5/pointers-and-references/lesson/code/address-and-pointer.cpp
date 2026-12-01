#include <bits/stdc++.h>
using namespace std;

// Swap through two pointers: the function gets addresses and writes through them.
void swapByPointer(int* p, int* q) {
    int t = *p;
    *p = *q;
    *q = t;
}

// Swap through two references: x and y are other names for the caller's variables.
void swapByReference(int& x, int& y) {
    int t = x;
    x = y;
    y = t;
}

int main() {
    int x = 10;
    int* p = &x;            // p holds the address of x
    cout << "x = " << x << ", *p = " << *p << "\n";
    *p = 25;                // write into the box p points to
    cout << "after *p = 25: x = " << x << "\n";
    int y = 4;
    p = &y;                 // the same pointer now points to another box
    *p = *p + 1;
    cout << "after p = &y and *p = *p + 1: x = " << x << ", y = " << y << "\n";

    int a = 3, b = 7;
    swapByPointer(&a, &b);
    cout << "swap by pointer: a = " << a << ", b = " << b << "\n";
    swapByReference(a, b);
    cout << "swap by reference: a = " << a << ", b = " << b << "\n";
    return 0;
}
