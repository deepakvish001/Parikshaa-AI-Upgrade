#include <bits/stdc++.h>
using namespace std;

// Add the last digit, then drop it, until no digits are left.
// n can be up to 10^18, so it is a long long. The sum is at most 162.
int digitSum(long long n) {
    int total = 0;
    while (n > 0) {
        total += n % 10;
        n /= 10;
    }
    return total;
}

// 0 and 1 are not prime. Then try every d with d * d <= x.
bool isPrime(int x) {
    if (x < 2) return false;
    for (int d = 2; d * d <= x; d++) {
        if (x % d == 0) return false;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        int s = digitSum(n);      // viz: sum
        bool lucky = isPrime(s);  // viz: check
        string verdict = lucky ? "LUCKY" : "PLAIN";
        out += verdict;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
