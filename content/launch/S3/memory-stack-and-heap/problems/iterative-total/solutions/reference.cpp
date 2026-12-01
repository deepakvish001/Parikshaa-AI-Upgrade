#include <bits/stdc++.h>
using namespace std;

// A loop, not recursion: n can be 10^6, and 10^6 nested calls would need far more stack than a judge gives.
// balance <= 9 * 10^6 and total < 10^9 + 7, so total + balance fits in long long (and even in int).
const long long MOD = 1000000007LL;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string digits;
    cin >> n >> digits;
    long long balance = 0, total = 0;
    for (int i = 0; i < n; i++) {
        balance += digits[i] - '0';                 // viz: add
        total = (total + balance) % MOD;            // viz: total
    }
    cout << balance << "\n" << total << "\n";
    return 0;
}
