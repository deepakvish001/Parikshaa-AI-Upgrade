#include <bits/stdc++.h>
using namespace std;

int gcdOf(int a, int b) {
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

// Wrong: the return type is long long, but a * b is worked out in int first,
// so for a, b around 10^5 and above the product wraps before the division.
long long lcmOf(int a, int b) {
    return a * b / gcdOf(a, b);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int a, b;
        cin >> a >> b;
        cout << gcdOf(a, b) << " " << lcmOf(a, b) << '\n';
    }
    return 0;
}
