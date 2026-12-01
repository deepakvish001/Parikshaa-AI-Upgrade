#include <bits/stdc++.h>
using namespace std;

// Correct counting, but with the default std::hash<long long>, which is the identity.
// Tags that are all multiples of the bucket count go into 1 bucket.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<long long, int> cnt;
    long long best = 0;
    int best_c = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        int c = ++cnt[x];
        if (c > best_c || (c == best_c && x < best)) {
            best = x, best_c = c;
        }
    }
    cout << best << ' ' << best_c << '\n';
    return 0;
}
