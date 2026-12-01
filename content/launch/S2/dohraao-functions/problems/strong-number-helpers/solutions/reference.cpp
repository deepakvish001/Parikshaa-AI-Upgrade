#include <bits/stdc++.h>
using namespace std;

// 0! = 1 and 1! = 1: the loop does not run, and result stays 1.
long long factorial(int d) {
    long long result = 1;
    for (int k = 2; k <= d; k++) result *= k;
    return result;
}

long long digitFactorialSum(long long n) {
    long long total = 0;
    while (n > 0) {
        int d = n % 10;
        total += factorial(d);  // viz: digit
        n /= 10;
    }
    return total;
}

// Compare with n itself, which this function still has unchanged.
bool isStrong(long long n) {
    return digitFactorialSum(n) == n;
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
        string answer = isStrong(n) ? "YES" : "NO";
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
