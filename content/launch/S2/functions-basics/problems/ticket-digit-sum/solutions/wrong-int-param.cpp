#include <bits/stdc++.h>
using namespace std;

// Wrong: main reads long long, but the parameter is a 32-bit int. A ticket above
// 2147483647 is cut down when it is passed in, often to a negative number, so the sum is wrong.
int digitSum(int n) {
    int total = 0;
    while (n > 0) {
        total += n % 10;
        n /= 10;
    }
    return total;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        int sa = digitSum(a), sb = digitSum(b);
        if (sa > sb) cout << "FIRST\n";
        else if (sa < sb) cout << "SECOND\n";
        else cout << "EQUAL\n";
    }
    return 0;
}
