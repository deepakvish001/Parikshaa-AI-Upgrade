#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every stone, try every jump length 1..a[i] and lower the jump count of the stone
// it lands on. That is the sum of min(a[i], n - 1 - i) steps, about 7 * 10^9 when every stone throws far.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    const int INF = INT_MAX;
    vector<int> best(n, INF);
    best[0] = 0;
    for (int i = 0; i < n - 1; i++) {
        if (best[i] == INF) continue;
        long long last = min<long long>(n - 1, i + a[i]);
        for (long long j = i + 1; j <= last; j++) {
            if (best[i] + 1 < best[j]) best[j] = best[i] + 1;
        }
    }
    cout << (best[n - 1] == INF ? -1 : best[n - 1]) << '\n';
    return 0;
}
