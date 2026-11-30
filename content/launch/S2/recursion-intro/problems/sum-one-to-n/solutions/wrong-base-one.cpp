#include <bits/stdc++.h>
using namespace std;

// Wrong: thinks "the smallest sum is 1" and returns 1 for n == 0,
// so every answer is one too big.
int sumTo(int n) {
    if (n == 0) return 1;
    return sumTo(n - 1) + n;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        cout << sumTo(n) << '\n';
    }
    return 0;
}
