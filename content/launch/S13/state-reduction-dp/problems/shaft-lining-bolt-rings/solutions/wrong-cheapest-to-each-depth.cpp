#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<long long> price(k + 1), rock(n + 1, 0), best(n + 1, LLONG_MAX);
    vector<int> last(n + 1, 1);
    for (int i = 1; i <= k; i++) cin >> price[i];
    for (int i = 1; i < n; i++) cin >> rock[i];
    best[0] = 0;
    for (int d = 0; d < n; d++) {
        if (best[d] == LLONG_MAX) continue;
        for (int size = last[d]; size <= k && d + size <= n; size += last[d]) {
            long long now = best[d] + rock[d] + price[size];
            if (now < best[d + size]) best[d + size] = now, last[d + size] = size;
        }
    }
    cout << best[n] << '\n';
}
