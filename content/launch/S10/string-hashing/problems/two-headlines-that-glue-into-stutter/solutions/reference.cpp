#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 MOD = (1ULL << 61) - 1;
u64 mulm(u64 a, u64 b) {
    __uint128_t p = (__uint128_t)a * b;
    u64 r = (u64)(p >> 61) + (u64)(p & MOD);
    return r >= MOD ? r - MOD : r;
}
long long countStutters(const vector<string>& words) {
    size_t top = 0;
    for (auto& w : words) top = std::max(top, w.size());
    vector<u64> power(top + 1, 1);
    for (size_t i = 0; i < top; i++) power[i + 1] = mulm(power[i], 131542391);
    vector<vector<u64>> pre;
    unordered_map<u64, long long> seen;
    long long total = 0;
    for (auto& w : words) {
        vector<u64> p(w.size() + 1, 0);
        for (size_t i = 0; i < w.size(); i++) p[i + 1] = (mulm(p[i], 131542391) + w[i]) % MOD;
        total += seen[p.back()]++;
        pre.push_back(p);
    }
    for (auto& p : pre) {
        int n = p.size() - 1;
        for (int k = 1; k <= (n - 1) / 2; k++) {
            if (p[k] == (p[n] + MOD - mulm(p[n - k], power[k])) % MOD) {  // viz: ends
                u64 middle = (p[n - k] + MOD - mulm(p[k], power[n - 2 * k])) % MOD;
                auto it = seen.find(middle);
                if (it != seen.end()) total += it->second;  // viz: look
            }
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    cout << countStutters(words) << '\n';
    return 0;
}
