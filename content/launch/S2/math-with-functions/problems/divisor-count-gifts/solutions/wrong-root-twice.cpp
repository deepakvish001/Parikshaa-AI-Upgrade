#include <bits/stdc++.h>
using namespace std;

// Wrong: adds 2 for every i that divides n, so for a perfect square the root
// (i == n / i) is counted twice. 36 gives 10 instead of 9.
int countDivisors(long long n) {
    int count = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) count += 2;
    }
    return count;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << countDivisors(n) << '\n';
    }
    return 0;
}
