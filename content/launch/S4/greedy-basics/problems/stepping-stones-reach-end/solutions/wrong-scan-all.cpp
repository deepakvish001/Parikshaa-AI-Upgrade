#include <bits/stdc++.h>
using namespace std;

// Mistake: takes i + a[i] from EVERY stone, even stones we can never stand on. On 3 1 1 0 5 2 we
// are stuck on stone 4, but stone 5's jump of 5 is counted anyway, so it prints YES.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long reach = 1;
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        reach = std::max(reach, i + x);
    }
    if (reach >= n) cout << "YES\n";
    else cout << reach << "\n";
    return 0;
}
