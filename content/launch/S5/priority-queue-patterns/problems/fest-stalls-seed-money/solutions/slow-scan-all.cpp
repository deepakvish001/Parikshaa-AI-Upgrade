#include <bits/stdc++.h>
using namespace std;

// Slow idea: no heap. In each of the k rounds, scan all n stalls for the unused one with the
// largest profit among those Anaya can start. O(n * k): 10^10 checks when n = k = 100000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long w;
    cin >> n >> k >> w;
    vector<long long> c(n), p(n);
    for (auto& x : c) cin >> x;
    for (auto& x : p) cin >> x;
    vector<char> used(n, 0);
    for (int r = 0; r < k; r++) {
        int best = -1;
        for (int i = 0; i < n; i++) {
            if (!used[i] && c[i] <= w && (best < 0 || p[i] > p[best])) best = i;
        }
        if (best < 0) break;
        used[best] = 1;
        w += p[best];
    }
    cout << w << '\n';
    return 0;
}
