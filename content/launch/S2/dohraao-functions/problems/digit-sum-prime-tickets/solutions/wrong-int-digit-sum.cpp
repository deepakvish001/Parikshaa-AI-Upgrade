#include <bits/stdc++.h>
using namespace std;

// Wrong: digitSum takes an int. A ticket above 2147483647 is cut to its low 32 bits
// (often a negative number), so the digit sum of a different number is tested.
int digitSum(int n) {
    int total = 0;
    while (n > 0) {
        total += n % 10;
        n /= 10;
    }
    return total;
}

bool isPrime(int x) {
    if (x < 2) return false;
    for (int d = 2; d * d <= x; d++) {
        if (x % d == 0) return false;
    }
    return true;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << (isPrime(digitSum(n)) ? "LUCKY" : "PLAIN") << '\n';
    }
    return 0;
}
