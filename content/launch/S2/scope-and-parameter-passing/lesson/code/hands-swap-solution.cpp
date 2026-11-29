#include <bits/stdc++.h>
using namespace std;

// Swap the caller's two variables. Hint: the parameters need &.
void swapValues(long long& a, long long& b) {
    long long t = a;
    a = b;
    b = t;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        swapValues(a, b);
        cout << a << ' ' << b << '\n';
    }
    return 0;
}
