#include <bits/stdc++.h>
using namespace std;

void tryToDouble(int x) {     // x is a copy
    x = x * 2;
}

void reallyDouble(int& x) {   // x is another name for the caller's variable
    x = x * 2;
}

void swapBoth(int& a, int& b) {
    int t = a;
    a = b;
    b = t;
}

int main() {
    int n = 7;
    tryToDouble(n);
    cout << "after tryToDouble: " << n << '\n';
    reallyDouble(n);
    cout << "after reallyDouble: " << n << '\n';
    int p = 1, q = 2;
    swapBoth(p, q);
    cout << "p = " << p << ", q = " << q << '\n';
    return 0;
}
