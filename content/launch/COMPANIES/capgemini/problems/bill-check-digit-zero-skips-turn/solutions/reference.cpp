#include <bits/stdc++.h>
using namespace std;

int checkDigit(long long x) {
    int total = 0, turn = 0;
    while (x > 0) {
        int digit = x % 10;
        x /= 10;
        if (digit != 0) {
            int product = digit * (turn % 3 + 1);
            total += product / 10 + product % 10;  // viz: add
            turn++;
        }
    }
    return (10 - total % 10) % 10;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long x;
        cin >> x;
        cout << checkDigit(x) << '\n';
    }
    return 0;
}
