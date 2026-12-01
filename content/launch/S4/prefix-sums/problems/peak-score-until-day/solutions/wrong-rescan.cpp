#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every question walks days 1..r again. With 5 * 10^4 questions
// near the end of 2 * 10^5 days that is about 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    string out;
    while (q--) {
        int r;
        cin >> r;
        long long total = 0, best = LLONG_MIN;
        for (int i = 1; i <= r; i++) {
            total += a[i];
            if (total > best) best = total;
        }
        out += to_string(best) + '\n';
    }
    cout << out;
    return 0;
}
