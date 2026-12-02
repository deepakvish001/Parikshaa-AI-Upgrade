#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // bal = (Ramu's kilos) - (Shamu's kilos) over sacks 1..i; it can reach 10^14 in size: long long.
    // Sacks l..r are fair exactly when bal after r equals bal after l - 1.
    map<long long, long long> seen;  // a tree map: no hash that chosen weights could attack
    seen[0] = 1;
    long long bal = 0;
    long long ans = 0;  // viz: start
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        bal += (i % 2 == 1) ? x : -x;
        auto it = seen.find(bal);
        long long before = (it == seen.end()) ? 0 : it->second;
        ans += before;
        seen[bal] = before + 1;  // viz: add
    }
    cout << ans << "\n";
    return 0;
}
