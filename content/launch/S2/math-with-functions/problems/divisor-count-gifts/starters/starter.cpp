#include <bits/stdc++.h>
using namespace std;

// Return how many numbers from 1 to n divide n exactly.
// Tip: divisors come in pairs (i, n / i); walk i while i * i <= n.
int countDivisors(long long n) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << countDivisors(n) << '\n';
    }
    return 0;
}
