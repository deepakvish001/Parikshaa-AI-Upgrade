#include <bits/stdc++.h>
using namespace std;

// Wrong: the base case is b == 1 ("one thali brings a rupees"). It is right for
// b >= 1, but b = 0 skips it: the calls go to b = -1, -2, ... and never reach 1.
// The program overflows the stack, or the optimiser turns it into garbage.
long long multiply(long long a, int b) {
    if (b == 1) return a;
    return a + multiply(a, b - 1);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a;
        int b;
        cin >> a >> b;
        cout << multiply(a, b) << '\n';
    }
    return 0;
}
