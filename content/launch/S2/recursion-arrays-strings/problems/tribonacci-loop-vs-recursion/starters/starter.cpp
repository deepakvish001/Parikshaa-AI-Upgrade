#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Return T(n) % MOD, where T(0) = 0, T(1) = 1, T(2) = 1, T(n) = T(n - 1) + T(n - 2) + T(n - 3).
// n can be 10^5: plain recursion is far too slow. Use a loop that keeps only the last three values,
// and take % MOD after every addition.
long long tribMod(int n) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        out += to_string(tribMod(n)) + "\n";
    }
    cout << out;
    return 0;
}
