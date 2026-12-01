#include <bits/stdc++.h>
using namespace std;

// Wrong: mixes up the two groups. It says n - r friends pay the higher share,
// but only the first r = T % n friends pay 1 rupee more.
int main() {
    long long T, n;
    cin >> T >> n;
    long long base = T / n, r = T % n;
    if (r > 0) {
        cout << n - r << " friends pay " << base + 1 << '\n';
        cout << r << " friends pay " << base << '\n';
    } else {
        cout << n << " friends pay " << base << '\n';
    }
    return 0;
}
