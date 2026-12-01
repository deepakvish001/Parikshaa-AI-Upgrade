#include <bits/stdc++.h>
using namespace std;

// Mistake: builds the mask as 1 << i. The literal 1 is an int (32 bits), so for i >= 31 the
// shift is undefined behaviour; on x86 it usually acts like 1 << (i % 32), and 1 << 31 turns
// negative and is sign-extended. The answer for high switches is garbage. Use 1LL << i.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x;
    int q;
    cin >> x >> q;
    string out;
    for (int t = 0; t < q; t++) {
        int i;
        cin >> i;
        out += ((x & (1 << i)) != 0 ? "ON\n" : "OFF\n");
    }
    cout << out;
    return 0;
}
