#include <bits/stdc++.h>
using namespace std;

// n can be up to 10^18, which fits in long long (the limit is about 9.2 * 10^18).
long long digitSum(long long n) {
    long long total = 0;
    while (n > 0) {
        total += n % 10;
        n /= 10;
    }
    return total;
}

// Keep replacing n by its digit sum while it has two or more digits.
void solve(long long n, string &out) {
    int steps = 0;
    while (n >= 10) {
        n = digitSum(n);
        steps++;  // viz: round
    }
    out += to_string(n) + " " + to_string(steps) + "\n";  // viz: print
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
        solve(n, out);
    }
    cout << out;
    return 0;
}
