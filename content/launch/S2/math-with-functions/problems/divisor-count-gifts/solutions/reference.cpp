#include <bits/stdc++.h>
using namespace std;

// Divisors come in pairs (i, n / i). Walk i while i * i <= n.
int countDivisors(long long n) {
    int count = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            long long partner = n / i;
            if (i == partner) {
                count += 1;  // viz: root
            } else {
                count += 2;  // viz: pair
            }
        }
    }
    return count;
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
        int answer = countDivisors(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
