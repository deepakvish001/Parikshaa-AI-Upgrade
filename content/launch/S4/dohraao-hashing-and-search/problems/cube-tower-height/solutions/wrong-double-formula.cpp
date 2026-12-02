#include <bits/stdc++.h>
using namespace std;

// Mistake: solves (k(k+1)/2)^2 <= N with doubles: k = floor((sqrt(8 * sqrt(N) + 1) - 1) / 2).
// A double keeps only about 16 digits, so near 10^18 the value S(k) - 1 is stored as S(k), and the
// formula accepts 1 cube too many.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long n;
        cin >> n;
        double r = sqrt((double)n);
        long long k = (long long)floor((sqrt(8.0 * r + 1.0) - 1.0) / 2.0);
        cout << k << "\n";
    }
    return 0;
}
