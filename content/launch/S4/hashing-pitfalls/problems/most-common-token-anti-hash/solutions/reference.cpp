#include <bits/stdc++.h>
using namespace std;

// splitmix64 with an offset picked when the program starts: no fixed set of keys
// can be planned to fall into 1 bucket, unlike the identity hash of std::hash<long long>.
struct SplitMixHash {
    static unsigned long long mix(unsigned long long x) {
        x += 0x9e3779b97f4a7c15ULL;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
        return x ^ (x >> 31);
    }
    size_t operator()(unsigned long long x) const {
        static const unsigned long long OFFSET =
            chrono::steady_clock::now().time_since_epoch().count();
        return mix(x + OFFSET);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    unordered_map<long long, int, SplitMixHash> cnt;
    cnt.reserve(n);
    long long best = 0;
    int best_c = 0;
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        int c = ++cnt[x];  // viz: count
        // A higher count wins; an equal count wins only with a smaller tag.
        if (c > best_c || (c == best_c && x < best)) {
            best = x, best_c = c;  // viz: best
        }
    }
    cout << best << ' ' << best_c << '\n';
    return 0;
}
