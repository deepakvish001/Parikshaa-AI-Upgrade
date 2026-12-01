#include <bits/stdc++.h>
using namespace std;

// Even means the remainder by 2 is 0. Compare with 0, never with 1:
// in C++ -3 % 2 is -1, but -4 % 2 is still 0.
bool isEven(long long n) {
    return n % 2 == 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long floor;
        cin >> floor;
        bool even = isEven(floor);  // viz: check
        string lift = even ? "EVEN" : "ODD";
        out += lift;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
