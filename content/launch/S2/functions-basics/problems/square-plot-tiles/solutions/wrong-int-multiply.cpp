#include <bits/stdc++.h>
using namespace std;

// Wrong: the return type is long long, but x is an int, so x * x is done in 32-bit int
// and overflows before it is widened. A side of 50000 already gives a wrong count.
long long square(int x) {
    return x * x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int a, b;
        cin >> a >> b;
        cout << square(a) + square(b) << '\n';
    }
    return 0;
}
