#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // u[i] is a[i] as its 64-bit two's-complement pattern; signed -> unsigned is well defined
    vector<unsigned long long> u(n);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        u[i] = (unsigned long long)x;
    }
    unsigned long long ans = 0;
    for (int b = 0; b < 64; b++) {   // bits are numbered from 0, the lowest bit
        int cnt = 0;
        for (int i = 0; i < n; i++) cnt += (int)((u[i] >> b) & 1ULL);   // slips with bit b set
        if (cnt == 0) continue;
        unsigned long long rem = cnt % 3;   // every tripled amount adds 0 or 3: rem is bit b of the answer
        ans |= rem << b;   // viz: bit
    }
    // back to signed: bit 63 becomes the sign bit (two's complement, as on every modern compiler)
    long long res = (long long)ans;
    cout << res << "\n";   // viz: done
    return 0;
}
