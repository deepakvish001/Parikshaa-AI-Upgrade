#include <bits/stdc++.h>
using namespace std;

// std::hash<pair<...>> does not exist, so we write our own: splitmix64 on each half, with a random
// offset fixed at start-up, so a test cannot choose keys that pile into 1 bucket.
struct PairHash {
    static uint64_t splitmix64(uint64_t z) {
        z += 0x9e3779b97f4a7c15ULL;
        z = (z ^ (z >> 30)) * 0xbf58476d1ce4e5b9ULL;
        z = (z ^ (z >> 27)) * 0x94d049bb133111ebULL;
        return z ^ (z >> 31);
    }
    size_t operator()(const pair<long long, long long>& k) const {
        static const uint64_t SALT = chrono::steady_clock::now().time_since_epoch().count();
        return splitmix64(k.first + SALT) ^ (splitmix64(k.second + SALT) >> 1);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // 1 endpoint -> 1 number: shift into 0..2 * 10^9, base W = 2 * 10^9 + 1, at most about 4 * 10^18.
    // The code keeps the order of (x, y), so comparing codes compares endpoints.
    const long long OFF = 1000000000LL, W = 2000000001LL;
    unordered_map<pair<long long, long long>, int, PairHash> cnt;
    cnt.reserve(2 * n + 1);
    long long pairs = 0;  // up to n * (n - 1) / 2, about 5 * 10^9: long long
    for (int i = 0; i < n; i++) {
        long long x1, y1, x2, y2;
        cin >> x1 >> y1 >> x2 >> y2;
        long long p = (x1 + OFF) * W + (y1 + OFF);
        long long q = (x2 + OFF) * W + (y2 + OFF);
        if (q < p) {
            swap(p, q);  // viz: flip
        }
        int& c = cnt[{p, q}];
        pairs += c;  // viz: match
        c++;
    }
    cout << pairs << "\n";
    return 0;
}
