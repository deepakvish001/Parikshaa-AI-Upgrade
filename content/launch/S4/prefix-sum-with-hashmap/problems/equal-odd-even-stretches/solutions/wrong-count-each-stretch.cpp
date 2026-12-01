#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every start l and every end r with running odd and even counts,
// O(n^2). For n = 2 * 10^5 that is about 2 * 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> odd(n);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        odd[i] = (x % 2 != 0);
    }
    long long ans = 0;
    for (int l = 0; l < n; l++) {
        int diff = 0;
        for (int r = l; r < n; r++) {
            diff += odd[r] ? 1 : -1;
            if (diff == 0) ans++;
        }
    }
    cout << ans << "\n";
    return 0;
}
