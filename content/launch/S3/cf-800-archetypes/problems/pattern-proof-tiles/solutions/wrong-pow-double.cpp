#include <bits/stdc++.h>
using namespace std;

// Bug: the right closed form, ways(n) = (2^(n+1) + (-1)^n) / 3, but computed with pow()
// in double. A double keeps only 53 bits, so from n = 52 on the last digits are lost in
// rounding: n = 60 prints 768614336404564608 instead of 768614336404564651.
int main() {
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        double v = (pow(2.0, n + 1) + (n % 2 == 0 ? 1.0 : -1.0)) / 3.0;
        out += to_string((long long)v) + "\n";
    }
    cout << out;
    return 0;
}
