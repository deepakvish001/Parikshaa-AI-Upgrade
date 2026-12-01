#include <bits/stdc++.h>
using namespace std;

// WRONG: n and m are int, so n * (n - 1) is computed in 32 bits and wraps
// for n >= 46342, BEFORE the result reaches the long long on the left.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, m;
        cin >> n >> m;
        long long ans = n * (n - 1) / 2 - m * (m - 1) / 2;
        out += to_string(ans) + "\n";
    }
    cout << out;
    return 0;
}
