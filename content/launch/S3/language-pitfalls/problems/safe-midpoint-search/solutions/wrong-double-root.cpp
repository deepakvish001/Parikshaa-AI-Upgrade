#include <bits/stdc++.h>
using namespace std;

// No search at all: the root in double, cut to an integer. A double keeps only 53 bits, so a
// large n is rounded before the root is taken: 10^18 - 1 becomes 10^18, and its square root is
// exactly 10^9, 1 too many.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n;
        int e;
        cin >> n >> e;
        long long x = e == 1 ? n : e == 2 ? (long long)sqrt((double)n) : (long long)cbrt((double)n);
        out += to_string(x) + '\n';
    }
    cout << out;
    return 0;
}
