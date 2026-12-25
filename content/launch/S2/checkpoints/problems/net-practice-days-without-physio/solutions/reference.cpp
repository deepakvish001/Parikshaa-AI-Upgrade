#include <bits/stdc++.h>
using namespace std;

int soloDays(int n, int a, int b) {
    int x = a, y = b;
    while (y != 0) {
        int r = x % y;  // viz: step
        x = y;
        y = r;
    }
    int both = a / x * b;  // viz: lcm
    return n / a - n / both;
}

int main() {
    int n, a, b;
    cin >> n >> a >> b;
    cout << soloDays(n, a, b) << '\n';
    return 0;
}
