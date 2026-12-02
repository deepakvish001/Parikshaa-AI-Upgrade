#include <bits/stdc++.h>
using namespace std;

// reserve(n) avoids rehashing, but the hash is still the identity and the bucket count
// is a known prime (the first one in libstdc++'s list at or above n): it can still be attacked.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<long long, int> cnt;
    cnt.reserve(n);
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
