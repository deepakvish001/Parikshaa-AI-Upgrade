#include <bits/stdc++.h>
using namespace std;

// The total reaches 10^4 * 10^10 = 10^14, so it is long long, and so is every n * n.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long LIMIT = 100000000LL;
    int t;
    cin >> t;
    long long total = 0;                               // viz: start
    for (int i = 0; i < t; i++) {
        long long n;
        cin >> n;
        total = total + n * n;                         // viz: add
    }
    string verdict = total <= LIMIT ? "YES" : "NO";    // viz: verdict
    cout << total << '\n' << verdict << '\n';
    return 0;
}
