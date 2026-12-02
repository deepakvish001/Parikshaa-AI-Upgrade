#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long n;
        cin >> n;
        // Correct but slow: n / 1 + n / 2 + ... + n / n, one division per k, up to 10^12 of them.
        long long total = 0;
        for (long long k = 1; k <= n; k++) total += n / k;
        cout << total << '\n';
    }
    return 0;
}
