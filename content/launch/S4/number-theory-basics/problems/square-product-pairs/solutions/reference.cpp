#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    int mx = 1;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        mx = max(mx, a[i]);
    }
    // spf[x] = smallest prime factor of x
    vector<int> spf(mx + 1, 0);
    for (int i = 2; i <= mx; i++) {
        if (spf[i]) continue;
        for (long long j = i; j <= mx; j += i)
            if (!spf[j]) spf[j] = i;
    }
    vector<int> cnt(mx + 1, 0);   // square-free part -> how many values so far have it
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        int x = a[i];
        // square-free part: keep each prime that appears an odd number of times
        int core = 1, y = x;
        while (y > 1) {
            int p = spf[y], e = 0;
            while (y % p == 0) {
                y /= p;
                e++;
            }
            if (e % 2 == 1) core *= p;
        }
        long long before = cnt[core];
        pairs += before;   // viz: value
        cnt[core]++;
    }
    cout << pairs << '\n';
    return 0;
}
