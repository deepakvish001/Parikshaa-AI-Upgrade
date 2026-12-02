#include <bits/stdc++.h>
using namespace std;

// Mistake: prints 1, 2, ..., n - 1 and then minus their sum. All different, none 0, sum 0, but
// the last entry is -(n - 1) * n / 2, which leaves -10^9..10^9 once n is above about 44721.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        if (n == 1) {
            out += "-1\n";
            continue;
        }
        for (long long i = 1; i < n; i++) out += to_string(i) + " ";
        out += to_string(-(n - 1) * n / 2) + "\n";
    }
    cout << out;
    return 0;
}
