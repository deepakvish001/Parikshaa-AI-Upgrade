#include <bits/stdc++.h>
using namespace std;

// The brute force: for every garland, every pair i < j, add j - i when the kinds match.
// Correct, but O(n^2): 1 garland of 2 * 10^5 flowers has about 2 * 10^10 pairs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> c(n + 1);
        for (int j = 1; j <= n; j++) cin >> c[j];
        long long ans = 0;
        for (int j = 2; j <= n; j++)
            for (int i = 1; i < j; i++)
                if (c[i] == c[j]) ans += j - i;
        out += to_string(ans) + "\n";
    }
    cout << out;
    return 0;
}
