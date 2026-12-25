#include <bits/stdc++.h>
using namespace std;

int commonDivisor(int x, int y) {
    while (y != 0) {
        int r = x % y; x = y; y = r;  // viz: step
    }
    return x;
}

int bothStickers(int n, int a, int b) {
    int lcm = a / commonDivisor(a, b) * b;
    return n / lcm;
}

int main() {
    int n, a, b;
    cin >> n >> a >> b;
    cout << bothStickers(n, a, b) << '\n';
    return 0;
}
