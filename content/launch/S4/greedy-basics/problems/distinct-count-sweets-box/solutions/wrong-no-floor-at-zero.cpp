#include <bits/stdc++.h>
using namespace std;

// Lets the allowed count go below 0: after a kind keeps 0, the next one is "allowed" -1, so it
// loses more sweets than it has. On 1 1 1 it removes 0 + 1 + 2 = 3 instead of 2.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> c(n);
    for (int i = 0; i < n; i++) cin >> c[i];
    sort(c.begin(), c.end(), greater<long long>());
    long long allowed = c[0], removed = 0;
    for (int i = 0; i < n; i++) {
        long long keep = min(c[i], allowed);
        removed += c[i] - keep;
        allowed = keep - 1;
    }
    cout << removed << "\n";
    return 0;
}
