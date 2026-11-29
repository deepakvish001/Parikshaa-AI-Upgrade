#include <bits/stdc++.h>
using namespace std;

// Wrong: when a step is not calm, resets cur to 0. But the reading that breaks the stretch is
// itself the first reading of the next one, so every later stretch is counted one short.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int best = 1, cur = 1;
    for (int i = 1; i < n; i++) {
        if (llabs(a[i] - a[i - 1]) <= d) cur++;
        else cur = 0;
        best = max(best, cur);
    }
    cout << best << '\n';
    return 0;
}
