#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> c(n);
    for (int i = 0; i < n; i++) cin >> c[i];
    sort(c.begin(), c.end(), greater<long long>());   // the biggest count first
    long long allowed = c[0];   // the most this kind may keep: below the last kept count
    long long removed = 0;
    for (int i = 0; i < n; i++) {
        long long keep = min(c[i], allowed);
        removed += c[i] - keep;   // viz: keep
        allowed = max(0LL, keep - 1);
    }
    cout << removed << "\n";
    return 0;
}
