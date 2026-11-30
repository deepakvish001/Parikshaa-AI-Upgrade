#include <bits/stdc++.h>
using namespace std;

const unsigned long long MOD = 1000000007ULL;

// Wrong: "n is at most 10^18 and unsigned long long holds 1.8 * 10^19, so it is safe".
// But n * n for n = 10^18 is 10^36: the product wraps around 2^64 before % MOD is taken.
unsigned long long treeCost(unsigned long long a, unsigned long long b, int c, unsigned long long n) {
    if (n == 0) return 0;
    unsigned long long here = 1;
    for (int i = 0; i < c; i++) here = here * n;
    here %= MOD;
    unsigned long long rest = treeCost(a, b, c, n / b);
    return (here + a * rest) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        unsigned long long a, b, n;
        int c;
        cin >> a >> b >> c >> n;
        out += to_string(treeCost(a, b, c, n));
        out += '\n';
    }
    cout << out;
    return 0;
}
