#include <bits/stdc++.h>
using namespace std;

// Return true if n is even, false if n is odd. n can be negative.
bool isEven(long long n) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long floor;
        cin >> floor;
        cout << (isEven(floor) ? "EVEN" : "ODD") << '\n';
    }
    return 0;
}
