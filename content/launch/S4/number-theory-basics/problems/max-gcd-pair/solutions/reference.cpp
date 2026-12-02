#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    int M = 1;
    for (auto &v : a) {
        cin >> v;
        M = std::max(M, v);
    }
    // cnt[v] = how many ribbons have length v (repeats count separately).
    vector<int> cnt(M + 1, 0);
    for (int v : a) cnt[v]++;
    // The largest d with at least 2 lengths that are multiples of d is the largest gcd of a pair.
    // Walking the multiples d, 2d, 3d, ... for every d costs M/1 + M/2 + ... = O(M log M).
    int best = 1;
    for (int d = M; d >= 1; d--) {
        int multiples = 0;
        for (int m = d; m <= M && multiples < 2; m += d) multiples += cnt[m];  // viz: try
        if (multiples >= 2) {
            best = d;  // viz: found
            break;
        }
    }
    // Any 2 multiples of best have gcd exactly best, so the answer pair is the first 2 of them.
    int i1 = -1, i2 = -1;
    for (int i = 0; i < n && i2 < 0; i++) {
        if (a[i] % best != 0) continue;
        if (i1 < 0) i1 = i; else i2 = i;
    }
    cout << best << " " << i1 + 1 << " " << i2 + 1 << "\n";
    return 0;
}
