#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    int mx = 1;
    for (auto &v : a) {
        cin >> v;
        mx = max(mx, v);
    }
    vector<int> spf(mx + 1, 0);
    for (int i = 2; i <= mx; i++) {
        if (spf[i]) continue;
        for (long long j = i; j <= mx; j += i)
            if (!spf[j]) spf[j] = i;
    }
    vector<int> cnt(mx + 1, 0);
    long long pairs = 0;
    for (int x : a) {
        // Bug: keeps every prime once (the radical), not only the primes with an odd exponent
        int core = 1, y = x;
        while (y > 1) {
            int p = spf[y];
            while (y % p == 0) y /= p;
            core *= p;
        }
        pairs += cnt[core];
        cnt[core]++;
    }
    cout << pairs << '\n';
    return 0;
}
