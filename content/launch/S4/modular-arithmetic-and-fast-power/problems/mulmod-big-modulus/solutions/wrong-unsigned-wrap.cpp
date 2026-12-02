#include <bits/stdc++.h>
using namespace std;

// Mistake: "unsigned long long goes up to 1.8 * 10^19, that is enough". It is not: a * b can be
// 10^36. Unsigned overflow is defined in C++ (it wraps mod 2^64), so the program runs, but the
// remainder is of the wrong number.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        unsigned long long a, b, m;
        cin >> a >> b >> m;
        cout << (a * b) % m << "\n";
    }
    return 0;
}
