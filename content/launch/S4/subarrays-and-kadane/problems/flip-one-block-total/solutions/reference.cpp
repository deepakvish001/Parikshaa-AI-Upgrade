#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        total += a[i];
    }
    // Flipping block l..r with sum s changes the total by -2 * s, so flip the block with the
    // smallest sum. cur = smallest sum of a block ending at i, worst = smallest so far.
    long long cur = a[0], worst = a[0];
    for (int i = 1; i < n; i++) {
        cur = min(a[i], cur + a[i]);
        worst = min(worst, cur);   // viz: scan
    }
    // Flipping is optional: only flip when it helps.
    long long ans = worst < 0 ? total - 2 * worst : total;   // viz: answer
    cout << ans << '\n';
    return 0;
}
