#include <bits/stdc++.h>
using namespace std;

// Bug: builds b^d with pow() in double. A double keeps only about 16 digits, so
// 999999999999999999 and 10^18 become the same number.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        int d;
        cin >> a >> b >> d;
        double p = pow((double)b, d);
        double x = (double)a;
        if (x < p) cout << "ROOT\n";
        else if (x == p) cout << "EVEN\n";
        else cout << "LEAVES\n";
    }
    return 0;
}
