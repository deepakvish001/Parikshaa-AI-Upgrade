#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        long long s1 = 0;     // XOR of the checksums of all stretches
        long long allx = 0;   // XOR of all codes
        for (long long i = 1; i <= n; i++) {
            long long v;
            cin >> v;
            // tiffin i is in i * (n - i + 1) stretches; only an odd count leaves it in the XOR
            long long cnt = i * (n - i + 1);
            if (cnt % 2 == 1) s1 ^= v;   // viz: count
            allx ^= v;
        }
        // in the pairs, every code appears n - 1 times
        long long s2 = ((n - 1) % 2 == 1) ? allx : 0;
        out += to_string(s1) + " " + to_string(s2) + "\n";   // viz: day
    }
    cout << out;
    return 0;
}
