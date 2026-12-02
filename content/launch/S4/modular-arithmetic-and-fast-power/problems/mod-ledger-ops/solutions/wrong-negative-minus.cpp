#include <bits/stdc++.h>
using namespace std;

// Mistake: "- x" is done as (v - r) % MOD. In C++ the % of a negative number is negative, so
// when r > v the program prints a negative value instead of adding MOD back.
const long long MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    long long v = 0;
    for (int i = 0; i < q; i++) {
        string op;
        long long x;
        cin >> op >> x;
        long long r = x % MOD;
        if (op == "+") v = (v + r) % MOD;
        else if (op == "-") v = (v - r) % MOD;
        else v = v * r % MOD;
        cout << v << "\n";
    }
    return 0;
}
