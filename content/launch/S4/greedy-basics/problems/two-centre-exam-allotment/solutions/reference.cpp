#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(2 * n), b(2 * n);
    for (int i = 0; i < 2 * n; i++) cin >> a[i] >> b[i];
    // Send everyone to centre B first. Moving student i to A then changes the total by d[i] = a[i] - b[i].
    long long total = 0;
    vector<long long> d(2 * n);
    for (int i = 0; i < 2 * n; i++) {
        total += b[i];
        d[i] = a[i] - b[i];   // viz: diff
    }
    // Exactly n students must move to A: move the n with the smallest d (the biggest savings).
    sort(d.begin(), d.end());
    for (int k = 0; k < n; k++) {
        total += d[k];   // viz: move
    }
    cout << total << '\n';
    return 0;
}
