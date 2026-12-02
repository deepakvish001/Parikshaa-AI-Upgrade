#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: counts the entries l..r one by one for every question.
// With 2 * 10^5 entries and 3.4 * 10^4 wide questions that is about 6 * 10^9 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const char *names[6] = {"misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"};
    int n, q;
    cin >> n >> q;
    vector<int> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        int cnt[7] = {0};
        for (int i = l; i <= r; i++) cnt[a[i]]++;
        int best = 1;
        for (int k = 2; k <= 6; k++)
            if (cnt[k] > cnt[best]) best = k;
        out += names[best - 1];
        out += ' ';
        out += to_string(cnt[best]);
        out += '\n';
    }
    cout << out;
    return 0;
}
