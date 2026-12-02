#include <bits/stdc++.h>
using namespace std;

// Too slow: sorts strongest first, then a DP over blocks: best[i] = most squads from the
// strongest i players, trying every block j..i-1 as the last squad. Correct, but O(n^2):
// about 2 * 10^10 steps for 1 test with n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long x;
        cin >> n >> x;
        vector<long long> s(n);
        for (auto &v : s) cin >> v;
        sort(s.begin(), s.end(), greater<long long>());
        vector<long long> best(n + 1, 0);
        for (int i = 1; i <= n; i++) {
            best[i] = best[i - 1];
            for (int j = 0; j < i; j++)
                if ((long long)(i - j) * s[i - 1] >= x) best[i] = max(best[i], best[j] + 1);
        }
        cout << best[n] << "\n";
    }
    return 0;
}
