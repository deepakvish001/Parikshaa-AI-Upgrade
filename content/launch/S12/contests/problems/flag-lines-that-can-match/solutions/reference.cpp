#include <bits/stdc++.h>
using namespace std;

static long long pack(long long a, long long b, long long c) {
    const long long off = 1 << 19;
    return ((a + off) << 40) | ((b + off) << 20) | (c + off);
}
// Return the number of pieces of s that can be changed into t.
long long countMatching(const string& s, const string& t) {
    int want[3] = {0, 0, 0}, now[3] = {0, 0, 0};
    for (size_t i = 0; i < t.size(); i++) want[t[i] - 'a'] += i % 2 == 0 ? 1 : -1;
    unordered_map<long long, int> seen;
    seen.reserve(2 * s.size() + 8);
    seen[pack(want[0], want[1], want[2])] = 1;
    long long total = 0;
    for (size_t i = 0; i < s.size(); i++) {
        now[s[i] - 'a'] += i % 2 == 0 ? 1 : -1;
        auto it = seen.find(pack(now[0], now[1], now[2]));
        if (it != seen.end()) total += it->second;  // viz: flag
        int side = i % 2 == 0 ? -1 : 1;
        seen[pack(now[0] + side * want[0], now[1] + side * want[1], now[2] + side * want[2])]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    cin >> s >> t;
    cout << countMatching(s, t) << '\n';
    return 0;
}
