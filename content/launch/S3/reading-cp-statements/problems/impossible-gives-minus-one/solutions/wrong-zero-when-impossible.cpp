#include <bits/stdc++.h>
using namespace std;

// Bug: the answer starts at 0 and is only changed when x can be paid, so an impossible
// fee prints 0, as if "no coins" paid it. Since x >= 1, 0 is never right: on sample 1
// it prints 0 for x = 7, k = 4 and for x = 1, k = 5, where the answer is -1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long x, k;
        cin >> x >> k;
        long long ans = 0;
        long long q = x / k;
        if ((x - q * k) % 2 == 1) q--;
        long long rest = x - q * k;
        if (q >= 0 && rest % 2 == 0) ans = q + rest / 2;
        out += to_string(ans) + "\n";
    }
    cout << out;
    return 0;
}
