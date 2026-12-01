#include <bits/stdc++.h>
using namespace std;

// "The slips are 1..n plus one extra, so the extra one is sum - n(n+1)/2."
// True only when the repeated number appears exactly twice and every other number appears once.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        long long sum = 0;
        for (long long i = 1; i <= n + 1; i++) {
            long long x;
            cin >> x;
            sum += x;
        }
        out += to_string(sum - n * (n + 1) / 2) + "\n";
    }
    cout << out;
    return 0;
}
