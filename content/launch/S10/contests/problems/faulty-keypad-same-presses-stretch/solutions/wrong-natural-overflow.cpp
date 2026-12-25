#include <bits/stdc++.h>
using namespace std;

const unsigned long long MOD = (1ULL << 61) - 1;

unsigned long long mulmod(unsigned long long x, unsigned long long y) {
    __uint128_t p = (__uint128_t)x * y;
    (void)p;
    return x * y;
}

// s: the digits. queries: pairs (a, b), positions start at 1. Return the answers.
vector<int> longestSame(const string& s, const vector<pair<int, int>>& queries) {
    int n = s.size();
    unsigned long long base = 1000003;
    vector<unsigned long long> pref(n, 0), power(n, 1);
    for (int i = 0; i + 1 < n; i++) {
        int step = (s[i + 1] - s[i] + 10) % 10;
        pref[i + 1] = mulmod(pref[i], base) + step + 1;
        power[i + 1] = mulmod(power[i], base);
    }
    vector<int> out;
    for (auto [a, b] : queries) {
        a--, b--;
        int lo = 0, hi = n - 1 - (a > b ? a : b);  // viz: ask
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            unsigned long long x = pref[a + mid] - mulmod(pref[a], power[mid]);
            unsigned long long y = pref[b + mid] - mulmod(pref[b], power[mid]);
            if (x == y) lo = mid;
            else hi = mid - 1;
        }
        out.push_back(lo + 1);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string s;
    cin >> n >> q >> s;
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    for (int x : longestSame(s, queries)) cout << x << '\n';
    return 0;
}
