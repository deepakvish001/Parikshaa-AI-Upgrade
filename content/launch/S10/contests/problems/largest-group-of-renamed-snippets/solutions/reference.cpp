#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 M = (1ULL << 61) - 1;
const u64 B = 911382323;

u64 mulmod(u64 a, u64 b) {
    __uint128_t p = (__uint128_t)a * b;
    u64 r = (u64)(p & M) + (u64)(p >> 61);
    return r >= M ? r - M : r;
}

// Return {size of the largest group, its smallest start position}.
pair<int, int> cloneGroup(int n, int m, const vector<int>& code) {
    vector<int> prv(n, -1), nxt(n, n);
    unordered_map<int, int> last;
    for (int i = 0; i < n; i++) {
        if (code[i] < 0) continue;
        auto it = last.find(code[i]);
        if (it != last.end()) {
            prv[i] = it->second;
            nxt[it->second] = i;
        }
        last[code[i]] = i;
    }
    vector<u64> pw(n + 1, 1);
    for (int i = 1; i <= n; i++) pw[i] = mulmod(pw[i - 1], B);
    auto value = [&](int i, int left) -> u64 {
        if (code[i] < 0) return n - code[i];
        return prv[i] >= left ? i - prv[i] : 0;
    };
    u64 total = 0;
    for (int i = 0; i < m; i++) total = (total + mulmod(value(i, 0), pw[i])) % M;
    map<u64, pair<int, int>> groups;
    for (int left = 0; left + m <= n; left++) {
        u64 key = mulmod(total, pw[n - left]);
        auto& g = groups[key];
        if (g.first == 0) g.second = left + 1;
        g.first++;  // viz: group
        if (left + m == n) break;
        if (code[left] < 0) {
            total = (total + M - mulmod(n - code[left], pw[left])) % M;
        } else {
            int j = nxt[left];
            if (j < left + m) total = (total + M - mulmod(j - left, pw[j])) % M;
        }
        total = (total + mulmod(value(left + m, left + 1), pw[left + m])) % M;
    }
    pair<int, int> best = {0, 0};
    for (auto& entry : groups) {
        auto g = entry.second;
        if (g.first > best.first || (g.first == best.first && g.second < best.second)) best = g;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> code(n);
    for (int& v : code) cin >> v;
    auto answer = cloneGroup(n, m, code);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
