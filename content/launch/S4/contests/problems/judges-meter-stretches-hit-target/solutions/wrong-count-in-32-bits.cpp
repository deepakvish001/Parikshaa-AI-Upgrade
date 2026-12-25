#include <bits/stdc++.h>
using namespace std;

struct SafeHash {
    size_t operator()(long long key) const {
        static const uint64_t salt = chrono::steady_clock::now().time_since_epoch().count();
        uint64_t x = (uint64_t)key + salt;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
        return x ^ (x >> 31);
    }
};

long long countStretches(const vector<int>& a, long long target) {
    unordered_map<long long, int, SafeHash> seen[2];
    seen[0][0] = 1;
    long long q = 0;
    int total = 0;
    int n = a.size();
    for (int r = 1; r <= n; r++) {
        q = a[r - 1] - q;
        auto same = seen[r % 2].find(q - target);
        if (same != seen[r % 2].end()) total += same->second;
        auto other = seen[1 - r % 2].find(target - q);  // viz: judge
        if (other != seen[1 - r % 2].end()) total += other->second;
        seen[r % 2][q]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long target;
    cin >> n >> target;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countStretches(a, target) << '\n';
    return 0;
}
