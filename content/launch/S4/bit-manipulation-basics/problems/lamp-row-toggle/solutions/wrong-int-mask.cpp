#include <bits/stdc++.h>
using namespace std;

// Mistake: the mask is 1 << i with an int 1. For i >= 31 that shift is undefined behaviour
// in C++ (in practice 1 << 31 is negative and fills the top bits, and 1 << 40 acts like
// 1 << 8), so the high lamps change the wrong bits. Use 1LL << i.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x;
    int q;
    cin >> x >> q;
    string out;
    for (int t = 0; t < q; t++) {
        string op;
        int i;
        cin >> op >> i;
        if (op == "set") x |= (1 << i);
        else if (op == "clear") x &= ~(1 << i);
        else x ^= (1 << i);
        out += to_string(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
