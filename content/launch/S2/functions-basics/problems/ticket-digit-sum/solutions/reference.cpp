#include <bits/stdc++.h>
using namespace std;

// Add the last digit, then drop it, until no digits are left.
// n is a long long because a ticket can be up to 10^18.
int digitSum(long long n) {
    int total = 0;
    while (n > 0) {
        total += n % 10;
        n /= 10;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        int sa = digitSum(a);
        int sb = digitSum(b);  // viz: sums
        string verdict;
        if (sa > sb) verdict = "FIRST";
        else if (sa < sb) verdict = "SECOND";
        else verdict = "EQUAL";
        out += verdict;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
