#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 MODP = (1ULL << 61) - 1;
u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MODP) + (u64)(r >> 61);
    return x >= MODP ? x - MODP : x;
}

// Return the number of pairs of entries that can be mixed up.
long long closePairs(int m, const vector<string>& tickets) {
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    u64 base = rng() % (MODP - 1000) + 500;
    vector<u64> pw(m + 1, 1);
    for (int i = 0; i < m; i++) pw[i + 1] = mulmod(pw[i], base);
    map<string, long long> times;
    for (const string& w : tickets) times[w]++;
    unordered_map<u64, long long> byHash, holes;
    vector<u64> hs;
    for (auto& [word, c] : times) {
        u64 h = 0;
        for (char ch : word) h = (mulmod(h, base) + ch) % MODP;
        hs.push_back(h);
        byHash[h] = c;  // viz: put
    }
    long long total = 0;
    int k = 0;
    for (auto& [word, c] : times) {
        u64 h = hs[k++];
        for (int i = 0; i < m; i++) {
            u64 key = (h + MODP - mulmod(word[i], pw[m - 1 - i])) % MODP;
            long long& slot = holes[key];
            total += c * slot;
            slot += c;
        }
        for (int i = 0; i + 1 < m; i++) {
            int d = word[i + 1] - word[i];
            if (d > 0) {
                u64 other = (h + mulmod(d, (pw[m - 1 - i] + MODP - pw[m - 2 - i]) % MODP)) % MODP;
                auto it = byHash.find(other);
                if (it != byHash.end()) total += c * it->second;  // viz: code
            }
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> tickets(n);
    for (auto& w : tickets) cin >> w;
    cout << closePairs(m, tickets) << '\n';
    return 0;
}
