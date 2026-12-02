#include <bits/stdc++.h>
using namespace std;

// splitmix64 with a random offset fixed at start-up: nobody can pick keys that all land in 1 bucket.
struct SafeHash {
    static uint64_t splitmix64(uint64_t z) {
        z += 0x9e3779b97f4a7c15ULL;
        z = (z ^ (z >> 30)) * 0xbf58476d1ce4e5b9ULL;
        z = (z ^ (z >> 27)) * 0x94d049bb133111ebULL;
        return z ^ (z >> 31);
    }
    size_t operator()(uint64_t key) const {
        static const uint64_t SALT = chrono::steady_clock::now().time_since_epoch().count();
        return splitmix64(key + SALT);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    // Shift into 0..2 * 10^9, base W = 2 * 10^9 + 1. The largest key is about 4 * 10^18, so long long.
    const long long OFF = 1000000000LL;
    const long long W = 2000000001LL;
    unordered_set<long long, SafeHash> seen;
    seen.reserve(2 * n + 1);
    for (int i = 0; i < n; i++) {
        long long x, y;
        cin >> x >> y;
        long long key = (x + OFF) * W + (y + OFF);
        seen.insert(key);  // viz: store
    }
    string out;
    for (int i = 0; i < q; i++) {
        long long x, y;
        cin >> x >> y;
        long long key = (x + OFF) * W + (y + OFF);
        const char* ans = seen.count(key) ? "YES" : "NO";
        out += ans;  // viz: ask
        out += '\n';
    }
    cout << out;
    return 0;
}
