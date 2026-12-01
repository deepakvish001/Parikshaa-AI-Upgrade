#include <bits/stdc++.h>
using namespace std;

// coins = q + (x - q*k) / 2 shrinks as the number q of k-coins grows (k >= 2), so take
// the largest q whose rest x - q*k is even and not negative. 2 ways to fail: k even and
// x odd (every rest is odd), or k odd, x odd and x < k (q would have to be -1).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long x, k;
        cin >> x >> k;
        long long q = x / k;
        if ((x - q * k) % 2 == 1) q--;
        long long rest = x - q * k;                                            // viz: plan
        if (q < 0 || rest % 2 == 1) {
            out += "-1\n";                                                     // viz: impossible
        } else {
            out += to_string(q + rest / 2) + "\n";                             // viz: answer
        }
    }
    cout << out;
    return 0;
}
