#include <bits/stdc++.h>
using namespace std;

// Bug: n is an int, so n * (n + 1) is done in 32 bits. It overflows from n = 46341 on,
// even though the result is stored in long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        long long total = n * (n + 1) / 2;
        out += to_string(total);
        out += '\n';
    }
    cout << out;
    return 0;
}
