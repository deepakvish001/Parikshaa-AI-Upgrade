#include <bits/stdc++.h>
using namespace std;

// Wrong: decides "odd" by n % 2 == 1. In C++ -3 % 2 is -1, so every negative odd floor
// looks even and gets EVEN.
bool isEven(long long n) {
    if (n % 2 == 1) return false;
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << (isEven(n) ? "EVEN" : "ODD") << '\n';
    }
    return 0;
}
