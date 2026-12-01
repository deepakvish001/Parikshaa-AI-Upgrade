#include <bits/stdc++.h>
using namespace std;

// Return the sum of the digits of n. Example: digitSum(381) = 3 + 8 + 1 = 12.
// n can be up to 10^18, so it is a long long.
int digitSum(long long n) {
    // TODO: your code here
    return 0;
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
        int sa = digitSum(a), sb = digitSum(b);
        if (sa > sb) out += "FIRST\n";
        else if (sa < sb) out += "SECOND\n";
        else out += "EQUAL\n";
    }
    cout << out;
    return 0;
}
