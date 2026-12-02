#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every target it walks back from the last contest while the rating
// is at least t. That is up to n steps per target, about 1.2 * 10^10 for 1.1 * 10^5 contests and
// 1.1 * 10^5 targets that the whole history passes.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> rating(n + 1);
    for (int i = 1; i <= n; i++) cin >> rating[i];
    string out;
    while (q--) {
        int t;
        cin >> t;
        int j = n;
        while (j >= 1 && rating[j] >= t) j--;
        int ans = (j == n) ? -1 : j + 1;
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
