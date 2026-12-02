#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: checks every pair directly. With n = 2 * 10^5 in one test
// that is about 2 * 10^10 pairs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        long long ans = 0;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                if ((a[i] & a[j]) >= (a[i] ^ a[j])) ans++;
        cout << ans << "\n";
    }
    return 0;
}
